<script setup lang="ts">
const WORKER = 'https://open-in-agent.anaskhaaan-28.workers.dev';

const AGENTS = [
  { name: 'Claude',            color: '#CC785C' },
  { name: 'Claude Code',       color: '#9B5E43' },
  { name: 'Claude Code VSCode',color: '#007ACC' },
  { name: 'Cursor',            color: '#1A1A1A' },
  { name: 'Codex',             color: '#0D0D0D' },
  { name: 'Windsurf',          color: '#0BC6E3' },
  { name: 'JetBrains',         color: '#FF318C' },
  { name: 'Bolt.new',          color: '#7C3AED' },
  { name: 'Copilot',           color: '#24292F' },
  { name: 'VS Code',           color: '#007ACC' },
  { name: 'VS Code Insiders',  color: '#24A17B' },
  { name: 'Zed',               color: '#084CCF' },
  { name: 'Warp',              color: '#01A4FF' },
  { name: 'LM Studio',         color: '#6C3FC5' },
  { name: 'Kiro',              color: '#FF9900' },
  { name: 'OpenCode',          color: '#6B4FBB' },
  { name: 'Agent (Draft)',     color: '#475569' },
];

const FEATURES = [
  {
    title: '17 agents, one API',
    body: 'Claude Code, Cursor, Codex, Windsurf, JetBrains, Bolt.new, VS Code, Zed, Warp, and more. Eight agents pass the prompt directly via URL; the rest copy it to clipboard.',
    link: '/agents',
    linkText: 'See all agents',
  },
  {
    title: 'Prompt, payload, callback',
    body: 'Pass a natural language task, structured JSON context, and a webhook URL for results. The package assembles them into the right format for each agent automatically.',
    link: '/guide#use-cases',
    linkText: 'See use cases',
  },
  {
    title: 'Zero runtime dependencies',
    body: 'The /core export has no runtime dependencies at all. React is an optional peer dependency only needed for the component. Works in Vanilla JS, Node, or any framework.',
    link: '/api',
    linkText: 'API reference',
  },
  {
    title: 'Badge embeds, no install',
    body: 'Use the hosted service to embed agent badges in GitHub READMEs, HTML pages, or anywhere else. No npm, no React — just a URL.',
    link: '/builder',
    linkText: 'Open builder',
  },
  {
    title: 'Three themes',
    body: 'colorful uses each agent\'s brand color. mono is black-and-white with monospace font. inherit picks up your page\'s font, size, and color automatically.',
    link: '/guide#themes',
    linkText: 'See themes',
  },
  {
    title: 'IETF agent:// draft',
    body: 'Includes the agent:// URI scheme from draft-narvaneni-agent-uri-03, active until October 2026. No tools implement it yet — but it\'ll be ready when they do.',
    link: '/agents#ietf-draft',
    linkText: 'Learn more',
  },
];

const CODE = `import { OpenInAgent } from 'open-in-agent'

// Single agent
<OpenInAgent
  prompt="Scaffold a Next.js app with TypeScript"
  agent="claude-cli"
/>

// Multi-agent picker
<OpenInAgent
  prompt="Debug the failing auth tests"
  agents={['claude-cli', 'cursor', 'codex']}
  theme="colorful"
/>

// Vanilla JS
import { buildAgentUrl } from 'open-in-agent/core'

const url = buildAgentUrl('claude-cli', {
  prompt: 'Fix the memory leak in worker.ts',
  cwd: '/home/user/myproject',
})`;
</script>

<template>
  <div class="home-wrap">

    <!-- Hero -->
    <section class="hero">
      <div class="hero-glow" aria-hidden="true" />
      <div class="inner">
        <div class="hero-label">open-in-agent</div>
        <h1 class="hero-heading">
          Open tasks in<br>AI agents.
        </h1>
        <p class="hero-sub">
          A React button and vanilla JS utility that opens Claude Code, Cursor,
          Codex, Windsurf, and 13&nbsp;more AI coding agents via OS deep links
          — with your prompt pre-filled.
        </p>
        <div class="hero-actions">
          <a href="/guide" class="btn-primary">Get started</a>
          <a href="/agents" class="btn-ghost">17 agents</a>
        </div>
      </div>

      <!-- Agent strip -->
      <div class="agent-strip-wrap">
        <div class="agent-strip">
          <span
            v-for="a in [...AGENTS, ...AGENTS]"
            :key="a.name + Math.random()"
            class="agent-pill"
            :style="{ background: a.color + '22', color: a.color, borderColor: a.color + '44' }"
          >{{ a.name }}</span>
        </div>
      </div>
    </section>

    <!-- Code + description -->
    <section class="code-section">
      <div class="inner split">
        <div class="code-desc">
          <div class="section-eyebrow">How it works</div>
          <h2>One component.<br>Any agent.</h2>
          <p>
            Drop <code>OpenInAgent</code> into your docs or dashboard. It constructs
            the correct OS deep link for each agent and fires it — the user sees
            the prompt pre-filled and just presses Enter.
          </p>
          <p>
            Agents that don't accept a prompt URL get it copied to clipboard
            automatically, with a visual indicator.
          </p>
          <div class="code-links">
            <a href="/guide">Read the guide</a>
            <a href="/api">API reference</a>
          </div>
        </div>
        <div class="code-block-wrap">
          <div class="code-chrome">
            <span class="code-chrome-dot" />
            <span class="code-chrome-dot" />
            <span class="code-chrome-dot" />
            <span class="code-chrome-lang">tsx</span>
          </div>
          <pre class="code-pre"><code>{{ CODE }}</code></pre>
        </div>
      </div>
    </section>

    <!-- Install -->
    <section class="install-section">
      <div class="inner">
        <div class="section-eyebrow">Install</div>
        <div class="install-row">
          <pre class="install-cmd"><code>npm install open-in-agent</code></pre>
          <pre class="install-cmd"><code>pnpm add open-in-agent</code></pre>
          <pre class="install-cmd"><code>yarn add open-in-agent</code></pre>
        </div>
        <p class="install-note">
          React 18+ is an optional peer dependency (only needed for the component).
          The <code>/core</code> export works in any environment.
        </p>
      </div>
    </section>

    <!-- Features -->
    <section class="features-section">
      <div class="inner">
        <div class="section-eyebrow">Features</div>
        <div class="features-grid">
          <div v-for="f in FEATURES" :key="f.title" class="feature-card">
            <h3>{{ f.title }}</h3>
            <p>{{ f.body }}</p>
            <a :href="f.link" class="feature-link">{{ f.linkText }} &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Embed anywhere -->
    <section class="embed-section">
      <div class="inner">
        <div class="section-eyebrow">Hosted service</div>
        <h2>Embed anywhere — no install.</h2>
        <p class="embed-sub">
          Use the hosted badge service to put agent buttons in GitHub READMEs,
          HTML pages, or any markdown file. Just a URL.
        </p>
        <div class="embed-preview">
          <img
            :src="`${WORKER}/badge/claude-cli`"
            alt="Open in Claude Code"
            class="embed-badge"
          />
          <img
            :src="`${WORKER}/badge/cursor`"
            alt="Open in Cursor"
            class="embed-badge"
          />
          <img
            :src="`${WORKER}/badge/codex`"
            alt="Open in Codex"
            class="embed-badge"
          />
          <img
            :src="`${WORKER}/badge/windsurf`"
            alt="Open in Windsurf"
            class="embed-badge"
          />
        </div>
        <pre class="embed-code"><code>[![Open in Claude Code]({{ WORKER }}/badge/claude-cli)]({{ WORKER }}/open/claude-cli?prompt=YOUR+PROMPT)</code></pre>
        <a href="/builder" class="btn-primary btn-sm">Open builder</a>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* ─── Layout shell ────────────────────────────────────────────── */

.home-wrap {
  padding-top: 0;
}

.inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 32px;
}

.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

/* ─── Eyebrow ─────────────────────────────────────────────────── */

.section-eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  margin-bottom: 12px;
}

/* ─── Hero ────────────────────────────────────────────────────── */

.hero {
  position: relative;
  padding: 100px 0 0;
  overflow: hidden;
}

.hero-glow {
  position: absolute;
  top: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: 800px;
  height: 500px;
  background: radial-gradient(ellipse at center, rgba(204, 120, 92, 0.10) 0%, transparent 70%);
  pointer-events: none;
}

.hero-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
  margin-bottom: 20px;
}

.hero-heading {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-optical-sizing: auto;
  font-weight: 800;
  font-size: clamp(3rem, 7vw, 5.5rem);
  line-height: 1.0;
  letter-spacing: -0.04em;
  color: var(--vp-c-text-1);
  margin: 0 0 24px;
}

.hero-sub {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  max-width: 540px;
  margin: 0 0 36px;
}

.hero-actions {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 72px;
}

/* ─── Buttons ─────────────────────────────────────────────────── */

.btn-primary {
  display: inline-block;
  padding: 10px 24px;
  background: var(--vp-c-brand-1);
  color: #fff !important;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: background 0.15s, transform 0.12s;
  letter-spacing: -0.01em;
}

.btn-primary:hover {
  background: var(--vp-c-brand-2);
  transform: translateY(-1px);
}

.btn-ghost {
  display: inline-block;
  padding: 10px 24px;
  background: transparent;
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none !important;
  transition: border-color 0.15s, color 0.15s, transform 0.12s;
  letter-spacing: -0.01em;
}

.btn-ghost:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
  transform: translateY(-1px);
}

.btn-sm {
  padding: 8px 18px;
  font-size: 0.85rem;
}

/* ─── Agent strip ─────────────────────────────────────────────── */

.agent-strip-wrap {
  overflow: hidden;
  padding: 0;
  position: relative;
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
}

.agent-strip-wrap::before,
.agent-strip-wrap::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100px;
  z-index: 2;
  pointer-events: none;
}

.agent-strip-wrap::before {
  left: 0;
  background: linear-gradient(to right, var(--vp-c-bg), transparent);
}

.agent-strip-wrap::after {
  right: 0;
  background: linear-gradient(to left, var(--vp-c-bg), transparent);
}

.agent-strip {
  display: flex;
  gap: 10px;
  padding: 14px 0;
  width: max-content;
  animation: scroll-strip 40s linear infinite;
}

@keyframes scroll-strip {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

.agent-pill {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 0.78rem;
  font-weight: 500;
  border: 1px solid;
  white-space: nowrap;
  letter-spacing: -0.01em;
}

/* ─── Code section ────────────────────────────────────────────── */

.code-section {
  padding: 96px 0;
}

.code-desc h2 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 2.2rem;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
  margin: 0 0 20px;
}

.code-desc p {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  margin-bottom: 16px;
}

.code-desc code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85em;
  background: var(--vp-c-bg-mute);
  padding: 2px 6px;
  border-radius: 4px;
  color: var(--vp-c-brand-1);
}

.code-links {
  display: flex;
  gap: 20px;
  margin-top: 28px;
}

.code-links a {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color 0.15s;
}

.code-links a:hover {
  border-color: var(--vp-c-brand-1);
}

.code-block-wrap {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
}

.code-chrome {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  background: #1c1916;
  border-bottom: 1px solid #2c2925;
}

.code-chrome-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #3a3632;
}

.code-chrome-lang {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: #615c57;
  margin-left: auto;
}

.code-pre {
  margin: 0;
  background: #161310;
  padding: 20px;
  overflow-x: auto;
}

.code-pre code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.82rem;
  line-height: 1.7;
  color: #c8c0b8;
  white-space: pre;
}

/* ─── Install section ─────────────────────────────────────────── */

.install-section {
  padding: 64px 0;
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.install-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.install-cmd {
  margin: 0;
  padding: 10px 18px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  flex: 1;
  min-width: 180px;
}

.install-cmd code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.82rem;
  color: var(--vp-c-text-1);
  white-space: nowrap;
}

.install-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  margin: 0;
}

.install-note code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85em;
  background: var(--vp-c-bg-mute);
  padding: 1px 5px;
  border-radius: 3px;
  color: var(--vp-c-brand-1);
}

/* ─── Features ────────────────────────────────────────────────── */

.features-section {
  padding: 96px 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  margin-top: 48px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
}

.feature-card {
  padding: 28px 28px 24px;
  background: var(--vp-c-bg-elv);
  border-right: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  transition: background 0.15s;
}

.feature-card:hover {
  background: var(--vp-c-bg-soft);
}

.feature-card:nth-child(3n) {
  border-right: none;
}

.feature-card:nth-last-child(-n+3) {
  border-bottom: none;
}

.feature-card h3 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  margin: 0 0 10px;
}

.feature-card p {
  font-size: 0.85rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  margin: 0 0 14px;
}

.feature-link {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  letter-spacing: -0.01em;
}

.feature-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ─── Embed section ───────────────────────────────────────────── */

.embed-section {
  padding: 96px 0;
  border-top: 1px solid var(--vp-c-divider);
}

.embed-section h2 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 2.2rem;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
  margin: 0 0 16px;
}

.embed-sub {
  font-size: 1rem;
  color: var(--vp-c-text-2);
  max-width: 500px;
  line-height: 1.65;
  margin: 0 0 32px;
}

.embed-preview {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.embed-badge {
  height: 28px;
  border-radius: 4px;
}

.embed-code {
  margin: 0 0 24px;
  padding: 14px 18px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow-x: auto;
}

.embed-code code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  white-space: pre;
}

/* ─── Responsive ──────────────────────────────────────────────── */

@media (max-width: 900px) {
  .split { grid-template-columns: 1fr; gap: 48px; }
  .features-grid { grid-template-columns: 1fr 1fr; }
  .feature-card:nth-child(2n) { border-right: none; }
  .feature-card:nth-child(3n) { border-right: 1px solid var(--vp-c-divider); }
}

@media (max-width: 640px) {
  .inner { padding: 0 20px; }
  .hero  { padding-top: 64px; }
  .features-grid { grid-template-columns: 1fr; }
  .feature-card { border-right: none !important; }
  .hero-heading { letter-spacing: -0.03em; }
  .code-section, .features-section, .embed-section { padding: 64px 0; }
}
</style>
