<script setup lang="ts">
import { ref } from 'vue';
import AgentButton from './AgentButton.vue';
import {
  AGENTS,
  ALL_AGENT_IDS,
  DEFAULT_AGENT_IDS,
  buildPromptContent,
  getDefaultAgentLabel,
  type AgentId,
} from '../agents';

type Theme = 'colorful' | 'mono' | 'inherit';

const theme = ref<Theme>('colorful');
const lastOpened = ref<string | null>(null);

function onOpen(agent: AgentId, url: string, copied: boolean) {
  lastOpened.value = `${AGENTS[agent].name}${copied ? ' — prompt copied to clipboard' : ''}`;
}

const splitOpen = ref(false);
const splitAgents: AgentId[] = ['claude-cli', 'claude-vscode', 'cursor', 'codex', 'windsurf', 'jetbrains', 'bolt'];
const allAgentPrompt = 'Hello from open-in-agent';

function openSplit(agent: AgentId) {
  splitOpen.value = false;
  onOpen(agent, AGENTS[agent].buildUrl({ prompt: 'Debug the failing auth tests' }), false);
  const url = AGENTS[agent].buildUrl({ prompt: 'Debug the failing auth tests. Run the test suite first, then fix root cause.' });
  if (AGENTS[agent].isWebUrl) window.open(url, '_blank', 'noopener');
  else window.location.href = url;
}

async function openAgentTile(agent: AgentId) {
  const options = { prompt: allAgentPrompt };
  const url = AGENTS[agent].buildUrl(options);
  let copied = false;

  if (!AGENTS[agent].supportsPrompt && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(buildPromptContent(options));
      copied = true;
    } catch {}
  }

  onOpen(agent, url, copied);
  if (AGENTS[agent].isWebUrl) window.open(url, '_blank', 'noopener');
  else window.location.href = url;
}
</script>

<template>
  <div class="demo-wrap">
    <div class="controls">
      <span class="controls-label">Theme</span>
      <div class="theme-switcher">
        <button v-for="t in ['colorful','mono','inherit']" :key="t"
          :class="['theme-opt', { active: theme === t }]"
          @click="theme = t as Theme">{{ t }}</button>
      </div>
      <div v-if="lastOpened" class="last-opened">Opened: {{ lastOpened }}</div>
    </div>

    <section class="demo-section">
      <h3>Single agent</h3>
      <div class="row">
        <AgentButton agent="claude-cli"   :prompt="'Install and configure PostgreSQL on this machine'" :theme="theme" @open="onOpen" />
        <AgentButton agent="claude-vscode" :prompt="'Install and configure PostgreSQL on this machine'" :theme="theme" @open="onOpen" />
        <AgentButton agent="cursor"   :prompt="'Install and configure PostgreSQL on this machine'" :theme="theme" @open="onOpen" />
        <AgentButton agent="codex"    :prompt="'Install and configure PostgreSQL on this machine'" :theme="theme" @open="onOpen" />
        <AgentButton agent="windsurf" :prompt="'Install and configure PostgreSQL on this machine'" :theme="theme" @open="onOpen" />
      </div>
      <div class="url-preview">{{ AGENTS['claude-cli'].buildUrl({ prompt: 'Install and configure PostgreSQL on this machine' }) }}</div>
    </section>

    <section class="demo-section">
      <h3>Multi-agent split button</h3>
      <div class="row">
        <div class="split-btn-wrap" :class="`theme-${theme}`">
          <AgentButton
            :agent="splitAgents[0]"
            prompt="Debug the failing auth tests. Run the test suite first, then fix root cause."
            :theme="theme"
            @open="onOpen"
          />
          <div class="split-divider" />
          <button class="split-chevron" :class="`theme-${theme}`" @click.stop="splitOpen = !splitOpen">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 8L1 3h10L6 8z"/>
            </svg>
          </button>
          <div v-if="splitOpen" class="split-dropdown" @click.stop>
            <button v-for="id in splitAgents" :key="id"
              class="split-item"
              @click="openSplit(id)">
              <span class="split-logo" :style="{ background: AGENTS[id].color }" v-html="AGENTS[id].icons.mono" />
              {{ AGENTS[id].name }}
            </button>
          </div>
        </div>
      </div>
      <p class="note">Left button opens the first agent directly. Chevron opens the picker.</p>
    </section>

    <section class="demo-section">
      <h3>Default agent set</h3>
      <div class="row">
        <AgentButton v-for="id in DEFAULT_AGENT_IDS" :key="id"
          :agent="id"
          prompt="Scaffold a Next.js 15 app with TypeScript, Tailwind, and Shadcn UI"
          :theme="theme"
          @open="onOpen"
        />
      </div>
      <p class="note">The built-in recommended picker starts with Claude Code, then offers Claude Code for VS Code, Claude, Cursor, Codex, Windsurf, and Bolt.new.</p>
    </section>

    <section class="demo-section">
      <h3>Themes</h3>
      <div class="themes-grid">
        <div v-for="t in ['colorful','mono','inherit']" :key="t" class="theme-row">
          <span class="theme-label">{{ t }}</span>
          <AgentButton agent="claude-cli" prompt="Review my last commit for security issues" :theme="t as Theme" @open="onOpen" />
        </div>
      </div>
    </section>

    <section class="demo-section">
      <h3>Custom labels</h3>
      <div class="row">
        <AgentButton agent="claude-cli" prompt="Security-review this PR for OWASP top-10 vulnerabilities" :theme="theme" label="Security review" @open="onOpen" />
        <AgentButton agent="cursor"     prompt="Write unit tests for all exported functions"               :theme="theme" label="Write tests"     @open="onOpen" />
        <AgentButton agent="claude-cli" prompt="Migrate to the latest Prisma schema"                       :theme="theme" label="Migrate schema"   @open="onOpen" />
      </div>
    </section>

    <section class="demo-section">
      <h3>OS-aware install</h3>
      <div class="row">
        <AgentButton agent="claude-cli" prompt="Install Redis on this machine. First detect the OS (macOS / Linux / Windows). Use the correct package manager and verify the service is running." :theme="theme" label="Install Redis" @open="onOpen" />
        <AgentButton agent="claude-vscode" prompt="Install Redis on this machine. First detect the OS (macOS / Linux / Windows). Use the correct package manager and verify the service is running." :theme="theme" label="Install Redis" @open="onOpen" />
        <AgentButton agent="codex"      prompt="Install Redis on this machine. First detect the OS (macOS / Linux / Windows). Use the correct package manager and verify the service is running." :theme="theme" label="Install Redis" @open="onOpen" />
      </div>
    </section>

    <section class="demo-section">
      <h3>All 17 agents</h3>
      <div class="all-agents-grid">
        <div v-for="id in ALL_AGENT_IDS" :key="id" class="agent-tile">
          <button
            class="agent-tile-main"
            :style="{ '--agent-color': AGENTS[id].color, '--agent-ink': AGENTS[id].textColor }"
            @click="openAgentTile(id)"
          >
            <span class="agent-tile-logo" v-html="AGENTS[id].icons.mono" />
            <span class="agent-tile-title">{{ getDefaultAgentLabel(id) }}</span>
          </button>
          <div class="agent-tile-meta">
            <code class="agent-tile-scheme" :title="AGENTS[id].scheme">{{ AGENTS[id].scheme }}</code>
            <span class="agent-tile-cap" :class="{
              prompt: AGENTS[id].supportsPrompt && !AGENTS[id].isDraft,
              clipboard: !AGENTS[id].supportsPrompt,
              draft: AGENTS[id].isDraft
            }">
              {{ AGENTS[id].isDraft ? 'draft' : AGENTS[id].supportsPrompt ? 'prompt URL' : 'clipboard' }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="demo-section">
      <h3>URL builder helpers</h3>
      <div class="url-table">
        <div v-for="row in [
          { label: 'cursor file', url: `cursor://file//Users/me/project/src/auth.ts:47:12` },
          { label: 'cursor folder', url: `cursor://file//Users/me/project/` },
          { label: 'vscode file', url: `vscode://file//Users/me/project/` },
          { label: 'codex thread', url: `codex://threads/019c871c-b1f9-7f60-9c4f-87ed09f13592` },
          { label: 'agent:// draft', url: `agent://localhost/task` },
        ]" :key="row.label" class="url-row">
          <span class="url-label">{{ row.label }}</span>
          <code class="url-val">{{ row.url }}</code>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.demo-wrap {
  max-width: 860px;
  margin: 0 auto;
  padding: 0 0 64px;
}

.controls {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 20px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  margin-bottom: 40px;
}

.controls-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-family: 'JetBrains Mono', monospace;
}

.theme-switcher {
  display: flex;
  gap: 4px;
}

.theme-opt {
  padding: 4px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-family: 'JetBrains Mono', monospace;
  cursor: pointer;
  transition: background-color var(--motion-fast) var(--motion-ease), border-color var(--motion-fast) var(--motion-ease), color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

.theme-opt.active {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  border-color: var(--vp-c-text-1);
}

.theme-opt:active { transform: scale(0.97); }

.last-opened {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: #4ade80;
  margin-left: auto;
}

.demo-section {
  margin-bottom: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.demo-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.demo-section h3 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
  margin: 0 0 16px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.note {
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
  margin: 10px 0 0;
}

.url-preview {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: var(--vp-c-text-3);
  margin-top: 10px;
  word-break: break-all;
}

.themes-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.theme-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.theme-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  width: 70px;
  flex-shrink: 0;
}

.split-btn-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  border-radius: 6px;
  overflow: visible;
}

.split-divider {
  width: 1px;
  height: 28px;
  background: rgba(255,255,255,0.25);
  flex-shrink: 0;
}

.split-btn-wrap.theme-mono .split-divider { background: rgba(255,255,255,0.15); }
.split-btn-wrap.theme-inherit .split-divider { background: currentColor; opacity: 0.2; }

.split-chevron {
  padding: 7px 9px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: opacity var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

.split-chevron:hover { opacity: 0.7; }
.split-chevron:active { transform: scale(0.97); }

.split-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  z-index: 50;
  min-width: 180px;
  overflow: hidden;
  transform-origin: top left;
  animation: dropdown-enter var(--motion-ui) var(--motion-ease-out);
}

.split-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 14px;
  background: none;
  border: none;
  text-align: left;
  font-size: 0.85rem;
  font-family: 'Instrument Sans', sans-serif;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: background-color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .split-item:hover {
    background: var(--vp-c-bg-soft);
    transform: translateX(2px);
  }
}

.split-logo {
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  color: #fff;
  flex-shrink: 0;
  font-size: 14px;
  line-height: 0;
}

.split-logo :deep(svg) {
  width: 14px;
  height: 14px;
  display: block;
}

.all-agents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}

.agent-tile {
  min-width: 0;
  padding: 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-elv);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color var(--motion-ui) var(--motion-ease), box-shadow var(--motion-ui) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .agent-tile:hover {
    border-color: var(--vp-c-brand-1);
    box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
    transform: translateY(-2px);
  }
}

.agent-tile-main {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 40px;
  padding: 5px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-1);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--motion-fast) var(--motion-ease), transform var(--motion-fast) var(--motion-ease-out);
}

.agent-tile-main:hover { background: var(--vp-c-bg-soft); }
.agent-tile-main:active { transform: scale(0.97); }

.agent-tile-logo {
  display: inline-flex;
  width: 28px;
  height: 28px;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: var(--agent-color);
  color: var(--agent-ink);
  font-size: 15px;
  line-height: 0;
}

.agent-tile-logo :deep(svg) {
  width: 15px;
  height: 15px;
  display: block;
}

.agent-tile-title {
  min-width: 0;
  overflow: hidden;
  color: var(--vp-c-text-1);
  font-size: 0.83rem;
  font-weight: 600;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agent-tile-meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) max-content;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.agent-tile-scheme {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  color: var(--vp-c-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agent-tile-cap {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 9999px;
  display: inline-block;
  width: fit-content;
  white-space: nowrap;
}

.agent-tile-cap.prompt    { background: rgba(21,128,61,0.12); color: #16a34a; }
.agent-tile-cap.clipboard { background: rgba(107,114,128,0.1); color: var(--vp-c-text-3); }
.agent-tile-cap.draft     { background: rgba(251,191,36,0.12); color: #d97706; }

.dark .agent-tile-cap.prompt    { background: rgba(21,128,61,0.2); color: #4ade80; }
.dark .agent-tile-cap.clipboard { background: rgba(156,163,175,0.1); color: var(--vp-c-text-3); }
.dark .agent-tile-cap.draft     { background: rgba(251,191,36,0.12); color: #fbbf24; }

.url-table {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.url-row {
  display: flex;
  gap: 16px;
  align-items: baseline;
  flex-wrap: wrap;
}

.url-label {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  width: 120px;
  flex-shrink: 0;
}

.url-val {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-mute);
  padding: 2px 8px;
  border-radius: 4px;
  word-break: break-all;
}

@keyframes dropdown-enter {
  from {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .theme-opt,
  .split-chevron,
  .split-item,
  .agent-tile-main,
  .agent-tile {
    transition: none;
  }

  .split-dropdown {
    animation: none;
  }

  .theme-opt:active,
  .split-chevron:active,
  .split-item:hover,
  .agent-tile-main:active,
  .agent-tile:hover {
    transform: none;
  }
}

@media (max-width: 640px) {
  .all-agents-grid { grid-template-columns: 1fr; }
  .url-label { width: auto; }
}
</style>
