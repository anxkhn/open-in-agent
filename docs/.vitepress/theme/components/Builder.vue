<script setup lang="ts">
import { ref, computed } from 'vue';

const WORKER = 'https://open-in-agent.anaskhaaan-28.workers.dev';

const AGENTS = [
  { id: 'claude',          name: 'Claude',               color: '#CC785C' },
  { id: 'claude-cli',      name: 'Claude Code',          color: '#9B5E43' },
  { id: 'claude-vscode',   name: 'Claude Code (VS Code)',color: '#007ACC' },
  { id: 'cursor',          name: 'Cursor',               color: '#1A1A1A' },
  { id: 'codex',           name: 'Codex',                color: '#0D0D0D' },
  { id: 'windsurf',        name: 'Windsurf',             color: '#0BC6E3' },
  { id: 'jetbrains',       name: 'JetBrains',            color: '#FF318C' },
  { id: 'copilot',         name: 'Copilot',              color: '#24292F' },
  { id: 'bolt',            name: 'Bolt.new',             color: '#7C3AED' },
  { id: 'vscode',          name: 'VS Code',              color: '#007ACC' },
  { id: 'vscode-insiders', name: 'VS Code Insiders',     color: '#24A17B' },
  { id: 'zed',             name: 'Zed',                  color: '#084CCF' },
  { id: 'warp',            name: 'Warp',                 color: '#01A4FF' },
  { id: 'lmstudio',        name: 'LM Studio',            color: '#6C3FC5' },
  { id: 'kiro',            name: 'Kiro',                 color: '#FF9900' },
  { id: 'opencode',        name: 'OpenCode',             color: '#6B4FBB' },
  { id: 'agent',           name: 'Agent (Draft)',        color: '#475569' },
];

const prompt = ref('Fix the failing tests in src/auth.ts');
const cwd = ref('');
const selectedAgent = ref('claude-cli');
const copied = ref<string | null>(null);

const agent = computed(() => AGENTS.find(a => a.id === selectedAgent.value)!);

const badgeUrl = computed(() =>
  `${WORKER}/badge/${selectedAgent.value}`
);

const openUrl = computed(() => {
  const params = new URLSearchParams({ prompt: prompt.value });
  if (cwd.value) params.set('cwd', cwd.value);
  return `${WORKER}/open/${selectedAgent.value}?${params}`;
});

const markdownSnippet = computed(() =>
  `[![Open in ${agent.value.name}](${badgeUrl.value})](${openUrl.value})`
);

const htmlSnippet = computed(() =>
  `<a href="${openUrl.value}">\n  <img src="${badgeUrl.value}" alt="Open in ${agent.value.name}" />\n</a>`
);

async function copyText(text: string, key: string) {
  await navigator.clipboard.writeText(text);
  copied.value = key;
  setTimeout(() => { copied.value = null; }, 1800);
}
</script>

<template>
  <div class="builder">

    <div class="builder-inputs">
      <div class="field">
        <label>Prompt</label>
        <textarea v-model="prompt" rows="3" placeholder="Describe the task…" />
      </div>

      <div class="field">
        <label>Working directory <span class="optional">(optional)</span></label>
        <input v-model="cwd" placeholder="/Users/you/myproject" />
      </div>

      <div class="field">
        <label>Agent</label>
        <div class="agent-grid">
          <button
            v-for="a in AGENTS"
            :key="a.id"
            class="agent-btn"
            :class="{ active: selectedAgent === a.id }"
            :style="selectedAgent === a.id ? { background: a.color, borderColor: a.color } : {}"
            @click="selectedAgent = a.id"
          >{{ a.name }}</button>
        </div>
      </div>
    </div>

    <div class="builder-output" v-if="prompt">
      <div class="preview-row">
        <img :src="badgeUrl" :alt="`Open in ${agent.name}`" class="badge-preview" />
        <a :href="openUrl" target="_blank" rel="noopener" class="open-btn"
          :style="{ background: agent.color }">
          Test open →
        </a>
      </div>

      <div class="snippet-block">
        <div class="snippet-label">
          Markdown
          <button class="copy-btn" @click="copyText(markdownSnippet, 'md')">
            {{ copied === 'md' ? 'Copied!' : 'Copy' }}
          </button>
        </div>
        <pre><code>{{ markdownSnippet }}</code></pre>
      </div>

      <div class="snippet-block">
        <div class="snippet-label">
          HTML
          <button class="copy-btn" @click="copyText(htmlSnippet, 'html')">
            {{ copied === 'html' ? 'Copied!' : 'Copy' }}
          </button>
        </div>
        <pre><code>{{ htmlSnippet }}</code></pre>
      </div>

      <div class="snippet-block">
        <div class="snippet-label">
          Badge URL
          <button class="copy-btn" @click="copyText(badgeUrl, 'badge')">
            {{ copied === 'badge' ? 'Copied!' : 'Copy' }}
          </button>
        </div>
        <pre><code>{{ badgeUrl }}</code></pre>
      </div>

      <div class="snippet-block">
        <div class="snippet-label">
          Open URL
          <button class="copy-btn" @click="copyText(openUrl, 'open')">
            {{ copied === 'open' ? 'Copied!' : 'Copy' }}
          </button>
        </div>
        <pre><code>{{ openUrl }}</code></pre>
      </div>
    </div>

  </div>
</template>

<style scoped>
.builder {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin: 1.5rem 0;
}

.builder-inputs {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.optional {
  font-weight: 400;
  color: var(--vp-c-text-3);
}

textarea, input {
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  font-family: inherit;
  resize: vertical;
  width: 100%;
  box-sizing: border-box;
}

textarea:focus, input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.agent-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.agent-btn {
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.15s;
}

.agent-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.agent-btn.active {
  color: #fff;
}

.builder-output {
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
  gap: 1rem;
  flex-wrap: wrap;
}

.badge-preview {
  height: 28px;
  border-radius: 4px;
}

.open-btn {
  display: inline-block;
  padding: 0.45rem 1rem;
  border-radius: 6px;
  color: #fff !important;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: opacity 0.15s;
}

.open-btn:hover {
  opacity: 0.85;
}

.snippet-block {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.snippet-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.copy-btn {
  padding: 0.2rem 0.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.15s;
}

.copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

pre {
  margin: 0;
  padding: 0.6rem 0.75rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  overflow-x: auto;
}

pre code {
  font-size: 0.8rem;
  color: var(--vp-c-text-1);
  white-space: pre-wrap;
  word-break: break-all;
  background: none;
  padding: 0;
}
</style>
