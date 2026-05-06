<script setup lang="ts">
import { ref, computed } from 'vue';
import { AGENTS, ALL_AGENT_IDS, type AgentId } from '../agents';

const WORKER = 'https://open-in-agent.anaskhaaan-28.workers.dev';

type Tab = 'embed' | 'react';
const tab = ref<Tab>('embed');

// ── shared ─────────────────────────────────────────────────────
const prompt  = ref('Fix the failing tests in src/auth.ts');
const cwd     = ref('');
const copied  = ref<string | null>(null);

async function copyText(text: string, key: string) {
  await navigator.clipboard.writeText(text);
  copied.value = key;
  setTimeout(() => { copied.value = null; }, 1800);
}

// ── Embed tab ──────────────────────────────────────────────────
const embedAgent    = ref<AgentId>('claude-cli');
const embedAgentDef = computed(() => AGENTS[embedAgent.value]);

const badgeUrl = computed(() => `${WORKER}/badge/${embedAgent.value}`);

const openUrl = computed(() => {
  const p = new URLSearchParams({ prompt: prompt.value });
  if (cwd.value) p.set('cwd', cwd.value);
  return `${WORKER}/open/${embedAgent.value}?${p}`;
});

const markdownSnippet = computed(() =>
  `[![Open in ${embedAgentDef.value.name}](${badgeUrl.value})](${openUrl.value})`
);

const htmlSnippet = computed(() =>
  `<a href="${openUrl.value}">\n  <img src="${badgeUrl.value}" alt="Open in ${embedAgentDef.value.name}" />\n</a>`
);

// ── React tab ──────────────────────────────────────────────────
type ReactMode = 'single' | 'multi';
const reactMode    = ref<ReactMode>('single');
const reactAgent   = ref<AgentId>('claude-cli');
const reactAgents  = ref<AgentId[]>(['claude-cli', 'cursor', 'codex']);
const reactTheme   = ref<'colorful' | 'mono' | 'inherit'>('colorful');
const reactLabel   = ref('');
const reactShowIcon = ref(true);
const reactCwd     = ref('');
const reactPayload = ref('');
const reactCallback = ref('');

function toggleReactAgent(id: AgentId) {
  const idx = reactAgents.value.indexOf(id);
  if (idx >= 0) {
    if (reactAgents.value.length > 1) reactAgents.value.splice(idx, 1);
  } else {
    reactAgents.value.push(id);
  }
}

const reactCode = computed(() => {
  const lines: string[] = ['<OpenInAgent'];
  lines.push(`  prompt="${prompt.value || 'Your task here'}"`);
  if (reactMode.value === 'single') {
    lines.push(`  agent="${reactAgent.value}"`);
  } else {
    lines.push(`  agents={[${reactAgents.value.map(a => `'${a}'`).join(', ')}]}`);
  }
  if (reactTheme.value !== 'colorful') lines.push(`  theme="${reactTheme.value}"`);
  if (reactLabel.value) lines.push(`  label="${reactLabel.value}"`);
  if (!reactShowIcon.value) lines.push(`  showIcon={false}`);
  if (reactCwd.value) lines.push(`  cwd="${reactCwd.value}"`);
  if (reactPayload.value) {
    try { JSON.parse(reactPayload.value); lines.push(`  payload={${reactPayload.value}}`); } catch {}
  }
  if (reactCallback.value) lines.push(`  callbackUrl="${reactCallback.value}"`);
  lines.push('/>');
  return lines.join('\n');
});
</script>

<template>
  <div class="builder">

    <!-- Tab bar -->
    <div class="tabs">
      <button :class="['tab', { active: tab === 'embed' }]" @click="tab = 'embed'">Badge embed</button>
      <button :class="['tab', { active: tab === 'react' }]" @click="tab = 'react'">React component</button>
    </div>

    <!-- Shared: prompt + cwd -->
    <div class="shared-inputs">
      <div class="field">
        <label>Prompt</label>
        <textarea v-model="prompt" rows="3" placeholder="Describe the task…" />
      </div>
      <div class="field">
        <label>Working directory <span class="opt">(optional)</span></label>
        <input v-model="cwd" placeholder="/path/to/project" />
      </div>
    </div>

    <!-- ── EMBED TAB ── -->
    <template v-if="tab === 'embed'">
      <div class="field">
        <label>Agent</label>
        <div class="pill-grid">
          <button v-for="id in ALL_AGENT_IDS" :key="id"
            class="pill"
            :class="{ active: embedAgent === id }"
            :style="embedAgent === id ? { background: AGENTS[id].color, borderColor: AGENTS[id].color, color: AGENTS[id].textColor } : {}"
            @click="embedAgent = id">{{ AGENTS[id].name }}</button>
        </div>
      </div>

      <div class="output-panel" v-if="prompt">
        <div class="preview-row">
          <img :src="badgeUrl" :alt="`Open in ${embedAgentDef.name}`" class="badge-img" />
          <a :href="openUrl" target="_blank" rel="noopener" class="test-btn"
            :style="{ background: embedAgentDef.color, color: embedAgentDef.textColor }">
            Test open
          </a>
        </div>
        <div v-for="s in [
          { key: 'md',    label: 'Markdown', text: markdownSnippet },
          { key: 'html',  label: 'HTML',     text: htmlSnippet },
          { key: 'badge', label: 'Badge URL',text: badgeUrl },
          { key: 'open',  label: 'Open URL', text: openUrl },
        ]" :key="s.key" class="snippet">
          <div class="snippet-header">
            <span class="snippet-label">{{ s.label }}</span>
            <button class="copy-btn" @click="copyText(s.text, s.key)">
              {{ copied === s.key ? 'Copied!' : 'Copy' }}
            </button>
          </div>
          <pre><code>{{ s.text }}</code></pre>
        </div>
      </div>
    </template>

    <!-- ── REACT TAB ── -->
    <template v-if="tab === 'react'">
      <div class="react-grid">
        <div class="react-left">

          <!-- Mode -->
          <div class="field">
            <label>Mode</label>
            <div class="seg">
              <button :class="['seg-opt', { active: reactMode === 'single' }]" @click="reactMode = 'single'">Single agent</button>
              <button :class="['seg-opt', { active: reactMode === 'multi'  }]" @click="reactMode = 'multi'">Multi-agent</button>
            </div>
          </div>

          <!-- Agent(s) -->
          <div class="field">
            <label>{{ reactMode === 'single' ? 'Agent' : 'Agents' }}</label>
            <div v-if="reactMode === 'single'" class="pill-grid">
              <button v-for="id in ALL_AGENT_IDS" :key="id"
                class="pill"
                :class="{ active: reactAgent === id }"
                :style="reactAgent === id ? { background: AGENTS[id].color, borderColor: AGENTS[id].color, color: AGENTS[id].textColor } : {}"
                @click="reactAgent = id">{{ AGENTS[id].name }}</button>
            </div>
            <div v-else class="pill-grid">
              <button v-for="id in ALL_AGENT_IDS" :key="id"
                class="pill"
                :class="{ active: reactAgents.includes(id) }"
                :style="reactAgents.includes(id) ? { background: AGENTS[id].color, borderColor: AGENTS[id].color, color: AGENTS[id].textColor } : {}"
                @click="toggleReactAgent(id)">{{ AGENTS[id].name }}</button>
            </div>
          </div>

          <!-- Theme -->
          <div class="field">
            <label>Theme</label>
            <div class="seg">
              <button v-for="t in ['colorful','mono','inherit']" :key="t"
                :class="['seg-opt', { active: reactTheme === t }]"
                @click="reactTheme = t as any">{{ t }}</button>
            </div>
          </div>

          <!-- Options -->
          <div class="options-row">
            <div class="field field-sm">
              <label>Label override</label>
              <input v-model="reactLabel" placeholder='Open in …' />
            </div>
            <div class="field field-sm">
              <label>CWD</label>
              <input v-model="reactCwd" placeholder="/path/to/project" />
            </div>
          </div>

          <div class="options-row">
            <div class="field field-sm">
              <label>Callback URL</label>
              <input v-model="reactCallback" placeholder="https://…/api/results" />
            </div>
            <div class="field field-sm">
              <label>Payload JSON</label>
              <input v-model="reactPayload" placeholder='{"file":"…","line":42}' />
            </div>
          </div>

          <label class="checkbox-row">
            <input type="checkbox" v-model="reactShowIcon" />
            Show icon
          </label>

        </div>

        <!-- Generated code -->
        <div class="react-right">
          <div class="snippet">
            <div class="snippet-header">
              <span class="snippet-label">JSX</span>
              <button class="copy-btn" @click="copyText(reactCode, 'jsx')">
                {{ copied === 'jsx' ? 'Copied!' : 'Copy' }}
              </button>
            </div>
            <pre class="code-out"><code>{{ reactCode }}</code></pre>
          </div>
          <p class="import-note">
            Import: <code>import {'{'} OpenInAgent {'}'} from 'open-in-agent'</code>
          </p>
        </div>
      </div>
    </template>

  </div>
</template>

<style scoped>
.builder {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin: 1.5rem 0;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 2px;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 0;
}

.tab {
  padding: 8px 18px;
  border: none;
  background: none;
  font-size: 0.875rem;
  font-weight: 500;
  font-family: 'Instrument Sans', sans-serif;
  color: var(--vp-c-text-2);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  transition: color 0.15s, border-color 0.15s;
}

.tab.active {
  color: var(--vp-c-brand-1);
  border-bottom-color: var(--vp-c-brand-1);
  font-weight: 600;
}

/* Fields */
.shared-inputs, .react-left {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.opt {
  font-weight: 400;
  color: var(--vp-c-text-3);
}

textarea, input {
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.875rem;
  font-family: inherit;
  resize: vertical;
  width: 100%;
  box-sizing: border-box;
}

textarea:focus, input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

/* Pills */
.pill-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pill {
  padding: 4px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-family: 'Instrument Sans', sans-serif;
  cursor: pointer;
  transition: all 0.12s;
}

.pill:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }

/* Segmented control */
.seg {
  display: flex;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  overflow: hidden;
  width: fit-content;
}

.seg-opt {
  padding: 6px 14px;
  border: none;
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-family: 'Instrument Sans', sans-serif;
  cursor: pointer;
  transition: all 0.12s;
}

.seg-opt:last-child { border-right: none; }

.seg-opt.active {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}

/* Options rows */
.options-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.field-sm input { font-size: 0.82rem; }

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

/* Output panel (embed tab) */
.output-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.preview-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.badge-img {
  height: 28px;
  border-radius: 4px;
}

.test-btn {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: opacity 0.15s;
}

.test-btn:hover { opacity: 0.85; }

/* React layout */
.react-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;
}

/* Snippets */
.snippet {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.snippet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.snippet-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--vp-c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-family: 'JetBrains Mono', monospace;
}

.copy-btn {
  padding: 2px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.12s;
}

.copy-btn:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }

pre {
  margin: 0;
  padding: 0.65rem 0.85rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  overflow-x: auto;
}

pre code {
  font-size: 0.78rem;
  color: var(--vp-c-text-1);
  white-space: pre-wrap;
  word-break: break-all;
  background: none;
  padding: 0;
  font-family: 'JetBrains Mono', monospace;
}

.code-out code {
  white-space: pre;
  word-break: normal;
}

.import-note {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  margin: 0;
}

.import-note code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85em;
  background: var(--vp-c-bg-mute);
  padding: 1px 5px;
  border-radius: 3px;
}

@media (max-width: 700px) {
  .react-grid { grid-template-columns: 1fr; }
  .options-row { grid-template-columns: 1fr; }
}
</style>
