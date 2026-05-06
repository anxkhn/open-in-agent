<script setup lang="ts">
import { ref, computed } from 'vue';
import AgentButton from './AgentButton.vue';
import {
  AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
  type AgentId,
} from '../agents';

const WORKER = 'https://open-in-agent.anaskhaaan-28.workers.dev';

type Tab = 'embed' | 'react';
const tab = ref<Tab>('embed');

const prompt  = ref('Reproduce the failing checkout flow locally, inspect src/checkout/session.ts, and ship the smallest safe fix.');
const cwd     = ref('');
const copied  = ref<string | null>(null);

async function copyText(text: string, key: string) {
  await navigator.clipboard.writeText(text);
  copied.value = key;
  setTimeout(() => { copied.value = null; }, 1800);
}

const embedAgent    = ref(BADGE_AGENT_IDS[0]);
const embedAgentDef = computed(() => AGENTS[embedAgent.value]);
const badgeLabel = ref('');
const badgeColor = ref('');
const badgeShowIcon = ref(true);
const badgeShowLabel = ref(true);
const badgeIconVariant = ref<'mono' | 'color'>('mono');

function htmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function markdownAlt(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/]/g, '\\]');
}

function jsxString(value: string): string {
  return `{${JSON.stringify(value)}}`;
}

const badgeDisplayLabel = computed(() => (
  badgeLabel.value || getDefaultBadgeLabel(embedAgent.value)
));

const badgeUrl = computed(() => {
  const p = new URLSearchParams();
  if (badgeLabel.value) p.set('label', badgeLabel.value);
  if (badgeColor.value) p.set('color', badgeColor.value);
  if (!badgeShowIcon.value) p.set('showIcon', 'false');
  if (!badgeShowLabel.value) p.set('showLabel', 'false');
  if (badgeIconVariant.value !== 'mono') p.set('icon', badgeIconVariant.value);
  const qs = p.toString();
  return `${WORKER}/badge/${embedAgent.value}${qs ? `?${qs}` : ''}`;
});

const badgePreviewUrl = computed(() => {
  const separator = badgeUrl.value.includes('?') ? '&' : '?';
  const signature = JSON.stringify({
    agent: embedAgent.value,
    label: badgeLabel.value,
    color: badgeColor.value,
    showIcon: badgeShowIcon.value,
    showLabel: badgeShowLabel.value,
    icon: badgeIconVariant.value,
  });
  return `${badgeUrl.value}${separator}__preview=${encodeURIComponent(signature)}`;
});

const openUrl = computed(() => embedAgentDef.value.buildUrl({
  prompt: prompt.value,
  cwd: cwd.value || undefined,
}));

const markdownSnippet = computed(() =>
  `[![${markdownAlt(badgeDisplayLabel.value)}](${badgeUrl.value})](${openUrl.value})`
);

const htmlSnippet = computed(() =>
  `<a href="${htmlAttr(openUrl.value)}">\n  <img src="${htmlAttr(badgeUrl.value)}" alt="${htmlAttr(badgeDisplayLabel.value)}" />\n</a>`
);

type ReactMode = 'single' | 'multi';
const reactMode    = ref<ReactMode>('single');
const reactAgent   = ref<AgentId>(DEFAULT_AGENT_ID);
const reactAgents  = ref<AgentId[]>(['claude-cli', 'claude-vscode', 'cursor', 'codex']);
const reactTheme   = ref<'colorful' | 'mono' | 'inherit'>('colorful');
const reactLabel   = ref('');
const reactShowIcon = ref(true);
const reactCwd     = ref('');
const reactPayload = ref('');
const reactCallback = ref('');

const effectiveReactCwd = computed(() => reactCwd.value || cwd.value || '');
const parsedReactPayload = computed<Record<string, unknown> | undefined>(() => {
  const raw = reactPayload.value.trim();
  if (!raw) return undefined;

  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {}

  return undefined;
});

function toggleReactAgent(id: AgentId) {
  const idx = reactAgents.value.indexOf(id);
  if (idx >= 0) {
    if (reactAgents.value.length > 1) reactAgents.value.splice(idx, 1);
  } else {
    reactAgents.value.push(id);
  }
}

function selectAllReactAgents() {
  reactAgents.value = [...ALL_AGENT_IDS];
}

const reactCode = computed(() => {
  const lines: string[] = ['<OpenInAgent'];
  lines.push(`  prompt=${jsxString(prompt.value || 'Your task here')}`);
  if (reactMode.value === 'single') {
    if (reactAgent.value !== DEFAULT_AGENT_ID) lines.push(`  agent="${reactAgent.value}"`);
  } else {
    lines.push(`  agents={[${reactAgents.value.map(a => `'${a}'`).join(', ')}]}`);
  }
  if (reactTheme.value !== 'colorful') lines.push(`  theme="${reactTheme.value}"`);
  if (reactLabel.value) lines.push(`  label=${jsxString(reactLabel.value)}`);
  if (!reactShowIcon.value) lines.push(`  showIcon={false}`);
  if (effectiveReactCwd.value) lines.push(`  cwd=${jsxString(effectiveReactCwd.value)}`);
  if (parsedReactPayload.value) {
    const payload = JSON.stringify(parsedReactPayload.value, null, 2).replace(/\n/g, '\n  ');
    lines.push(`  payload={${payload}}`);
  }
  if (reactCallback.value) lines.push(`  callbackUrl=${jsxString(reactCallback.value)}`);
  lines.push('/>');
  return lines.join('\n');
});

const reactPreviewAgent = computed(() => (
  reactMode.value === 'single' ? reactAgent.value : reactAgents.value[0] || DEFAULT_AGENT_ID
));

const reactPreviewLabel = computed(() => reactLabel.value || undefined);
</script>

<template>
  <div class="builder">
    <div class="tabs">
      <button :class="['tab', { active: tab === 'embed' }]" @click="tab = 'embed'">Badge button</button>
      <button :class="['tab', { active: tab === 'react' }]" @click="tab = 'react'">React component</button>
    </div>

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

    <template v-if="tab === 'embed'">
      <div class="field">
        <label>Agent</label>
        <div class="pill-grid">
          <button v-for="id in BADGE_AGENT_IDS" :key="id"
            class="pill"
            :class="{ active: embedAgent === id }"
            :style="{ '--agent-color': AGENTS[id].color }"
            @click="embedAgent = id">
            <span class="pill-icon" :style="{ '--agent-color': AGENTS[id].color }" v-html="AGENTS[id].icons.mono" />
            <span class="pill-label">{{ AGENTS[id].name }}</span>
          </button>
        </div>
      </div>

      <div class="badge-options">
        <div class="field">
          <label>Label</label>
          <input v-model="badgeLabel" placeholder="Open in Claude Code" />
        </div>
        <div class="field">
          <label>Background color</label>
          <input v-model="badgeColor" placeholder="#D97757" />
        </div>
        <label class="checkbox-row">
          <input type="checkbox" v-model="badgeShowIcon" />
          Show logo
        </label>
        <label class="checkbox-row">
          <input type="checkbox" v-model="badgeShowLabel" />
          Show label
        </label>
        <div class="field">
          <label>Logo variant</label>
          <div class="seg">
            <button v-for="variant in ['mono','color']" :key="variant"
              :class="['seg-opt', { active: badgeIconVariant === variant }]"
              @click="badgeIconVariant = variant as any">{{ variant }}</button>
          </div>
        </div>
      </div>

      <div class="output-panel" v-if="prompt">
        <div class="preview-row">
          <img :src="badgePreviewUrl" :alt="badgeDisplayLabel" class="badge-img" />
          <a :href="openUrl" target="_blank" rel="noopener" class="test-btn"
            :style="{ '--agent-color': embedAgentDef.color }">
            <span v-if="badgeShowIcon" class="test-btn-icon" v-html="embedAgentDef.icons.mono" />
            <span>{{ badgeDisplayLabel }}</span>
          </a>
        </div>
        <div v-for="s in [
          { key: 'md',    label: 'Markdown', text: markdownSnippet },
          { key: 'html',  label: 'HTML',     text: htmlSnippet },
          { key: 'badge', label: 'Badge URL',text: badgeUrl },
          { key: 'open',  label: 'Direct deep link', text: openUrl },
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

    <template v-if="tab === 'react'">
      <div class="react-grid">
        <div class="react-left">

          <div class="control-row">
            <div class="field">
              <label>Mode</label>
              <div class="seg">
                <button :class="['seg-opt', { active: reactMode === 'single' }]" @click="reactMode = 'single'">Single agent</button>
                <button :class="['seg-opt', { active: reactMode === 'multi'  }]" @click="reactMode = 'multi'">Multi-agent</button>
              </div>
            </div>

            <div class="field">
              <label>Theme</label>
              <div class="seg">
                <button v-for="t in ['colorful','mono','inherit']" :key="t"
                  :class="['seg-opt', { active: reactTheme === t }]"
                  @click="reactTheme = t as any">{{ t }}</button>
              </div>
            </div>

            <label class="checkbox-row compact-check">
              <input type="checkbox" v-model="reactShowIcon" />
              Show logo
            </label>
          </div>

          <div class="field agent-picker">
            <div class="field-header">
              <label>{{ reactMode === 'single' ? 'Agent' : 'Agents' }}</label>
              <button v-if="reactMode === 'multi'" class="mini-action" @click="selectAllReactAgents">
                Add all agents
              </button>
            </div>
            <div v-if="reactMode === 'single'" class="pill-grid">
              <button v-for="id in ALL_AGENT_IDS" :key="id"
                class="pill"
                :class="{ active: reactAgent === id }"
                :style="{ '--agent-color': AGENTS[id].color }"
                @click="reactAgent = id">
                <span class="pill-icon" :style="{ '--agent-color': AGENTS[id].color }" v-html="AGENTS[id].icons.mono" />
                <span class="pill-label">{{ AGENTS[id].name }}</span>
              </button>
            </div>
            <div v-else class="pill-grid">
              <button v-for="id in ALL_AGENT_IDS" :key="id"
                class="pill"
                :class="{ active: reactAgents.includes(id) }"
                :style="{ '--agent-color': AGENTS[id].color }"
                @click="toggleReactAgent(id)">
                <span class="pill-icon" :style="{ '--agent-color': AGENTS[id].color }" v-html="AGENTS[id].icons.mono" />
                <span class="pill-label">{{ AGENTS[id].name }}</span>
              </button>
            </div>
          </div>

          <div class="advanced-grid">
            <div class="field field-sm">
              <label>Label override</label>
              <input v-model="reactLabel" placeholder="Open in Claude Code" />
            </div>
            <div class="field field-sm">
              <label>CWD</label>
              <input v-model="reactCwd" placeholder="/path/to/project" />
            </div>
            <div class="field field-sm">
              <label>Callback URL</label>
              <input v-model="reactCallback" placeholder="https://…/api/results" />
            </div>
            <div class="field field-sm">
              <label>Payload JSON</label>
              <input v-model="reactPayload" placeholder='{"file":"…","line":42}' />
            </div>
          </div>

        </div>

        <div class="react-right">
          <div class="component-preview">
            <span class="snippet-label">Live preview</span>
            <div class="preview-stage">
              <template v-if="reactMode === 'single'">
                <AgentButton
                  :agent="reactAgent"
                  :prompt="prompt"
                  :theme="reactTheme"
                  :label="reactPreviewLabel"
                  :cwd="effectiveReactCwd || undefined"
                  :payload="parsedReactPayload"
                  :callback-url="reactCallback || undefined"
                  :show-icon="reactShowIcon"
                />
              </template>
              <template v-else>
                <div class="multi-preview">
                  <AgentButton
                    :agent="reactPreviewAgent"
                    :prompt="prompt"
                    :theme="reactTheme"
                    :label="reactPreviewLabel || getDefaultAgentLabel(reactPreviewAgent)"
                    :cwd="effectiveReactCwd || undefined"
                    :payload="parsedReactPayload"
                    :callback-url="reactCallback || undefined"
                    :show-icon="reactShowIcon"
                  />
                  <button class="preview-chevron" aria-label="Choose agent">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                      <path d="M6 8L1 3h10L6 8z"/>
                    </svg>
                  </button>
                </div>
              </template>
            </div>
          </div>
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
  transition: color var(--motion-fast) var(--motion-ease), border-color var(--motion-fast) var(--motion-ease);
}

.tab.active {
  color: var(--vp-c-brand-1);
  border-bottom-color: var(--vp-c-brand-1);
  font-weight: 600;
}

.shared-inputs, .react-left {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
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
  transition: border-color var(--motion-fast) var(--motion-ease), background-color var(--motion-fast) var(--motion-ease), box-shadow var(--motion-fast) var(--motion-ease);
}

textarea:focus, input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}

.pill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 7px;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  justify-content: flex-start;
  min-width: 0;
  min-height: 32px;
  padding: 5px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 500;
  font-family: 'Instrument Sans', sans-serif;
  cursor: pointer;
  transition:
    background-color var(--motion-fast) var(--motion-ease),
    border-color var(--motion-fast) var(--motion-ease),
    color var(--motion-fast) var(--motion-ease),
    transform var(--motion-fast) var(--motion-ease-out),
    box-shadow var(--motion-fast) var(--motion-ease);
}

.pill-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) {
  .pill:hover {
    background: var(--vp-c-bg);
    border-color: var(--agent-color);
    transform: translateY(-1px);
  }
}

.pill:active { transform: scale(0.97); }

.pill.active {
  background: var(--vp-c-bg);
  border-color: var(--agent-color);
  box-shadow: inset 0 0 0 1px var(--agent-color);
}

.pill-icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background: var(--agent-color);
  color: #fff;
  flex-shrink: 0;
  font-size: 13px;
  line-height: 0;
}

.pill-icon :deep(svg) {
  width: 13px;
  height: 13px;
  display: block;
}

.badge-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  align-items: end;
}

.seg {
  display: flex;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  overflow: hidden;
  width: 100%;
}

.seg-opt {
  flex: 1 1 0;
  min-height: 34px;
  padding: 6px 14px;
  border: none;
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-family: 'Instrument Sans', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--motion-fast) var(--motion-ease), color var(--motion-fast) var(--motion-ease);
}

.seg-opt:last-child { border-right: none; }

.seg-opt.active {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}

.control-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 14px;
  align-items: end;
}

.field-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.mini-action {
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.76rem;
  font-weight: 500;
  font-family: 'Instrument Sans', sans-serif;
  cursor: pointer;
  transition: background-color var(--motion-fast) var(--motion-ease), border-color var(--motion-fast) var(--motion-ease), color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

.mini-action:hover {
  background: var(--vp-c-bg-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.advanced-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}

.field-sm input { font-size: 0.82rem; }

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
  min-height: 38px;
  min-width: 0;
}

.compact-check {
  align-self: end;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
}

.output-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  animation: panel-enter var(--motion-page) var(--motion-ease-out);
}

.preview-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.badge-img {
  height: 24px;
  border-radius: 4px;
}

.test-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 32px;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  border: 1px solid var(--agent-color);
  color: var(--vp-c-text-1) !important;
  background: var(--vp-c-bg);
  text-decoration: none !important;
  transition: background-color var(--motion-fast) var(--motion-ease), border-color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

.test-btn-icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background: var(--agent-color);
  color: #fff;
  flex-shrink: 0;
  font-size: 13px;
  line-height: 0;
}

.test-btn-icon :deep(svg) {
  width: 13px;
  height: 13px;
  display: block;
}

@media (hover: hover) and (pointer: fine) {
  .test-btn:hover {
    background: var(--vp-c-bg-soft);
    transform: translateY(-1px);
  }
}

.test-btn:active { transform: scale(0.97); }

.react-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;
}

.react-right {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.component-preview {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.preview-stage {
  min-height: 72px;
  display: flex;
  align-items: center;
  min-width: 0;
  overflow: hidden;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  transition: border-color var(--motion-ui) var(--motion-ease), box-shadow var(--motion-ui) var(--motion-ease);
}

.multi-preview {
  display: inline-flex;
  align-items: stretch;
  min-width: 0;
}

.multi-preview :deep(.agent-btn) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.preview-chevron {
  display: inline-flex;
  width: 34px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--vp-c-divider);
  border-left: 0;
  border-radius: 0 6px 6px 0;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-2);
  transition: background-color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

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
  letter-spacing: 0;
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
  transition: border-color var(--motion-fast) var(--motion-ease), color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

.copy-btn:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.copy-btn:active { transform: scale(0.97); }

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

@keyframes panel-enter {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tab,
  textarea,
  input,
  .pill,
  .seg-opt,
  .mini-action,
  .test-btn,
  .preview-stage,
  .preview-chevron,
  .copy-btn {
    transition: none;
  }

  .output-panel {
    animation: none;
  }

  .pill:hover,
  .pill:active,
  .mini-action:hover,
  .test-btn:hover,
  .test-btn:active,
  .copy-btn:active {
    transform: none;
  }
}

@media (max-width: 700px) {
  .react-grid { grid-template-columns: 1fr; }
  .control-row, .advanced-grid { grid-template-columns: 1fr; }
  .badge-options { grid-template-columns: 1fr; }
}
</style>
