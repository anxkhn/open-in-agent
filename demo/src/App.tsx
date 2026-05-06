import { useState, CSSProperties } from 'react';
import {
  OpenInAgent,
  AGENTS,
  ALL_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  buildAgentUrl,
  buildCursorFileUrl,
  buildCodexThreadUrl,
  type AgentId,
  type Theme,
} from 'open-in-agent';

const MONO: CSSProperties = {
  fontFamily: '"ui-monospace","SFMono-Regular","Menlo","Consolas",monospace',
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 56 }}>
      <h2 style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#888', marginBottom: 20, marginTop: 0 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code style={{ ...MONO, fontSize: 12, background: '#f3f3f3', borderRadius: 4, padding: '2px 6px', wordBreak: 'break-all' }}>
      {children}
    </code>
  );
}

function Row({ children, gap = 12 }: { children: React.ReactNode; gap?: number }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap, alignItems: 'center' }}>{children}</div>;
}

function UrlPreview({ agentId, prompt }: { agentId: AgentId; prompt: string }) {
  const url = buildAgentUrl(agentId, { prompt });
  return (
    <p style={{ ...MONO, fontSize: 11, color: '#888', marginTop: 8, marginBottom: 0, wordBreak: 'break-all' }}>
      {url.length > 120 ? url.slice(0, 120) + '…' : url}
    </p>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('colorful');
  const [lastOpened, setLastOpened] = useState<string | null>(null);

  function handleOpen(agent: AgentId, url: string, copied: boolean) {
    setLastOpened(`${agent}${copied ? ' (prompt copied to clipboard)' : ''}`);
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px', fontFamily: 'system-ui, -apple-system, sans-serif', color: '#111' }}>

      {/* Header */}
      <div style={{ marginBottom: 56 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 8px' }}>open-in-agent</h1>
        <p style={{ color: '#555', margin: '0 0 24px', fontSize: 15 }}>
          React buttons that open tasks in AI coding agents via deep links.
        </p>
        <Row gap={8}>
          <span style={{ fontSize: 13, color: '#888' }}>Theme:</span>
          {(['colorful', 'mono', 'inherit'] as Theme[]).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              style={{
                ...MONO,
                fontSize: 12,
                padding: '4px 12px',
                border: '1px solid',
                borderColor: theme === t ? '#111' : '#ddd',
                borderRadius: 4,
                background: theme === t ? '#111' : 'transparent',
                color: theme === t ? '#fff' : '#555',
                cursor: 'pointer',
              }}
            >
              {t}
            </button>
          ))}
        </Row>
        {lastOpened && (
          <p style={{ ...MONO, fontSize: 12, marginTop: 12, color: '#2d9a4e' }}>
            Opened: {lastOpened}
          </p>
        )}
      </div>

      {/* 1. Single agent buttons */}
      <Section title="Single agent">
        <Row>
          <OpenInAgent prompt="Install and configure PostgreSQL on this machine" agent="claude" theme={theme} onOpen={handleOpen} />
          <OpenInAgent prompt="Install and configure PostgreSQL on this machine" agent="cursor" theme={theme} onOpen={handleOpen} />
          <OpenInAgent prompt="Install and configure PostgreSQL on this machine" agent="codex" theme={theme} onOpen={handleOpen} />
          <OpenInAgent prompt="Install and configure PostgreSQL on this machine" agent="windsurf" theme={theme} onOpen={handleOpen} />
          <OpenInAgent prompt="Install and configure PostgreSQL on this machine" agent="bolt" theme={theme} onOpen={handleOpen} />
        </Row>
        <UrlPreview agentId="claude" prompt="Install and configure PostgreSQL on this machine" />
      </Section>

      {/* 2. Multi-agent split button */}
      <Section title="Multi-agent picker (split button)">
        <Row>
          <OpenInAgent
            prompt="Debug the failing auth tests. Run the test suite first, then fix root cause."
            agents={['claude', 'cursor', 'codex', 'windsurf', 'jetbrains', 'bolt']}
            theme={theme}
            onOpen={handleOpen}
          />
        </Row>
        <p style={{ fontSize: 13, color: '#888', marginTop: 10, marginBottom: 0 }}>
          Left click opens the first agent directly. The chevron opens the picker.
        </p>
      </Section>

      {/* 3. Default picker (all recommended agents) */}
      <Section title="Default picker (no agents prop)">
        <Row>
          <OpenInAgent
            prompt="Scaffold a Next.js 15 app with TypeScript, Tailwind, and Shadcn UI"
            theme={theme}
            onOpen={handleOpen}
          />
        </Row>
      </Section>

      {/* 4. Themes side-by-side */}
      <Section title="Themes">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {(['colorful', 'mono', 'inherit'] as Theme[]).map((t) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ ...MONO, width: 72, fontSize: 12, color: '#888', flexShrink: 0 }}>{t}</span>
              <OpenInAgent prompt="Review my last commit for security issues" agent="claude" theme={t} onOpen={handleOpen} />
            </div>
          ))}
        </div>
      </Section>

      {/* 5. With payload */}
      <Section title="With structured payload">
        <Row>
          <OpenInAgent
            prompt="Analyze the error below and fix the root cause"
            payload={{ file: 'src/auth.ts', line: 47, error: 'TypeError: Cannot read properties of undefined (reading id)' }}
            agent="claude"
            theme={theme}
            onOpen={handleOpen}
          />
        </Row>
        <p style={{ fontSize: 13, color: '#666', marginTop: 10, marginBottom: 0 }}>
          Payload is appended to the prompt as a JSON block. The agent sees the full context.
        </p>
      </Section>

      {/* 6. With callback URL */}
      <Section title="With callback URL">
        <Row>
          <OpenInAgent
            prompt="Run the benchmark suite and report p95 latency per endpoint"
            callbackUrl="https://myapp.com/api/benchmark-results"
            agent="codex"
            theme={theme}
            label="Run benchmarks"
            onOpen={handleOpen}
          />
        </Row>
        <p style={{ fontSize: 13, color: '#666', marginTop: 10, marginBottom: 0 }}>
          The callback URL is appended as an instruction: "POST the result to …"
        </p>
      </Section>

      {/* 7. Custom label */}
      <Section title="Custom labels and showIcon">
        <Row>
          <OpenInAgent prompt="Security-review this PR" agent="claude" theme={theme} label="Security review" onOpen={handleOpen} />
          <OpenInAgent prompt="Write unit tests for all exported functions" agent="cursor" theme={theme} label="Write tests" onOpen={handleOpen} />
          <OpenInAgent prompt="Migrate to the latest Prisma schema" agent="codex" theme={theme} label="Migrate schema" showIcon={false} onOpen={handleOpen} />
        </Row>
      </Section>

      {/* 8. OS install helper */}
      <Section title="OS-aware install (classic use case)">
        <Row>
          <OpenInAgent
            prompt="Install Redis on this machine. First detect the OS (macOS / Linux distro / Windows). Use the correct package manager and verify the service is running after install."
            agents={['claude', 'claude-cli', 'codex']}
            theme={theme}
            label="Install Redis"
            onOpen={handleOpen}
          />
        </Row>
      </Section>

      {/* 9. All agents grid */}
      <Section title="All agents">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {ALL_AGENT_IDS.map((id) => {
            const def = AGENTS[id];
            const capable = PROMPT_CAPABLE_AGENT_IDS.includes(id);
            return (
              <div key={id} style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
                <div style={{ marginBottom: 8 }}>
                  <OpenInAgent
                    prompt="Hello from open-in-agent"
                    agent={id}
                    theme={theme}
                    onOpen={handleOpen}
                  />
                </div>
                <Code>{`${def.scheme}://`}</Code>
                <div style={{ marginTop: 6, fontSize: 11, color: capable ? '#2d9a4e' : def.isDraft ? '#c07a00' : '#999' }}>
                  {def.isDraft ? 'draft standard' : capable ? 'prompt via URL' : 'clipboard fallback'}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 10. URL builder helpers */}
      <Section title="URL builder helpers">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { label: 'Cursor file link', url: buildCursorFileUrl('/Users/me/project/src/auth.ts', 47, 12) },
            { label: 'Cursor folder link', url: buildCursorFileUrl('/Users/me/project/') },
            { label: 'VS Code file link', url: buildAgentUrl('vscode', { prompt: '', cwd: '/Users/me/project' }) },
            { label: 'Codex thread link', url: buildCodexThreadUrl('019c871c-b1f9-7f60-9c4f-87ed09f13592') },
            { label: 'agent:// draft', url: buildAgentUrl('agent', { prompt: 'Run the test suite' }) },
          ].map(({ label, url }) => (
            <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, color: '#555', width: 160, flexShrink: 0 }}>{label}</span>
              <Code>{url}</Code>
            </div>
          ))}
        </div>
      </Section>

    </div>
  );
}
