# Agents

open-in-agent supports 17 agents across desktop apps, web IDEs, and an IETF draft scheme. The React component can use all of them: agents with **Prompt URL** receive the prompt through the link, while agents without it copy the prompt to clipboard and open the app. Static badges only use the prompt-link agents listed first.

## Prompt-capable agents

Eight agents accept the prompt directly in the URL — no clipboard involved.

<div class="agent-grid">

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#D97757;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Claude</div>
      <span class="agent-scheme">claude://claude.ai/new</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Claude Desktop app. Opens a new Claude chat with the prompt pre-filled.</p>
  <p><strong>AgentId:</strong> <code>claude</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#D97757;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Claude Code (CLI)</div>
      <span class="agent-scheme">claude-cli://open</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Claude Code terminal agent. Supports <code>cwd</code> via <code>cwd</code> param. Max 5,000 characters.</p>
  <p><strong>AgentId:</strong> <code>claude-cli</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#007ACC;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Claude Code (VS Code)</div>
      <span class="agent-scheme">vscode://anthropic.claude-code/open</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Requires the <code>anthropic.claude-code</code> VS Code extension (v1.98.0+).</p>
  <p><strong>AgentId:</strong> <code>claude-vscode</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000000;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Cursor</div>
      <span class="agent-scheme">cursor://anysphere.cursor-deeplink/prompt</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Opens Cursor with prompt via <code>cursor://anysphere.cursor-deeplink/prompt?text=</code>. Max 8,000 characters.</p>
  <p><strong>AgentId:</strong> <code>cursor</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000000;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Codex</div>
      <span class="agent-scheme">codex://new</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>OpenAI Codex desktop app. Supports <code>cwd</code> via <code>path</code> param. <a href="https://github.com/openai/codex/issues/14686">Known URI registration bug on Windows</a>.</p>
  <p><strong>AgentId:</strong> <code>codex</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000000;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M23.78 5.004h-.228a2.187 2.187 0 00-2.18 2.196v4.912c0 .98-.804 1.775-1.76 1.775a1.818 1.818 0 01-1.472-.773L13.168 5.95a2.197 2.197 0 00-1.81-.95c-1.134 0-2.154.972-2.154 2.173v4.94c0 .98-.797 1.775-1.76 1.775-.57 0-1.136-.289-1.472-.773L.408 5.098C.282 4.918 0 5.007 0 5.228v4.284c0 .216.066.426.188.604l5.475 7.889c.324.466.8.812 1.351.938 1.377.316 2.645-.754 2.645-2.117V11.89c0-.98.787-1.775 1.76-1.775h.002c.586 0 1.135.288 1.472.773l4.972 7.163a2.15 2.15 0 001.81.95c1.158 0 2.151-.973 2.151-2.173v-4.939c0-.98.787-1.775 1.76-1.775h.194c.122 0 .22-.1.22-.222V5.225a.221.221 0 00-.22-.222z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Windsurf</div>
      <span class="agent-scheme">windsurf://cascade/newChat</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Windsurf (Codeium) Cascade panel. The <code>autoRun</code> param is broken — user must press Enter.</p>
  <p><strong>AgentId:</strong> <code>windsurf</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000000;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M24 9.333C24 18.666 20 24 9.333 24H8v-8h1.333C14 16 16 14 16 9.333V8h8v1.333zM8 16H0V8h8v8zM16 8H8V0h8v8z"></path></svg>
    </div>
    <div>
      <div class="agent-name">JetBrains</div>
      <span class="agent-scheme">jetbrains://idea/firebender/chat</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Any JetBrains IDE via the <a href="https://docs.firebender.com/integrations/deep-links">Firebender plugin</a>. Requires JetBrains Toolbox.</p>
  <p><strong>AgentId:</strong> <code>jetbrains</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000000;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg height="24" width="24" viewBox="0 0 256 368" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid"><path fill="currentColor" d="M109.586 217.013H0L200.34 0l-53.926 150.233H256L55.645 367.246l53.927-150.233z"/></svg>
    </div>
    <div>
      <div class="agent-name">Bolt.new</div>
      <span class="agent-scheme">https://bolt.new</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <span class="agent-badge web">Web</span>
  <p>StackBlitz Bolt.new. Opens in a new browser tab — not a local app. Prompt passed via <code>?prompt=</code>.</p>
  <p><strong>AgentId:</strong> <code>bolt</code></p>
</div>

</div>

## Clipboard agents

These agents open but don't accept a prompt via URL. The prompt is copied to clipboard automatically — just paste it.

<div class="agent-grid">

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#24292F;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19.245 5.364c1.322 1.36 1.877 3.216 2.11 5.817.622 0 1.2.135 1.592.654l.73.964c.21.278.323.61.323.955v2.62c0 .339-.173.669-.453.868C20.239 19.602 16.157 21.5 12 21.5c-4.6 0-9.205-2.583-11.547-4.258-.28-.2-.452-.53-.453-.868v-2.62c0-.345.113-.679.321-.956l.73-.963c.392-.517.974-.654 1.593-.654l.029-.297c.25-2.446.81-4.213 2.082-5.52 2.461-2.54 5.71-2.851 7.146-2.864h.198c1.436.013 4.685.323 7.146 2.864zm-7.244 4.328c-.284 0-.613.016-.962.05-.123.447-.305.85-.57 1.108-1.05 1.023-2.316 1.18-2.994 1.18-.638 0-1.306-.13-1.851-.464-.516.165-1.012.403-1.044.996a65.882 65.882 0 00-.063 2.884l-.002.48c-.002.563-.005 1.126-.013 1.69.002.326.204.63.51.765 2.482 1.102 4.83 1.657 6.99 1.657 2.156 0 4.504-.555 6.985-1.657a.854.854 0 00.51-.766c.03-1.682.006-3.372-.076-5.053-.031-.596-.528-.83-1.046-.996-.546.333-1.212.464-1.85.464-.677 0-1.942-.157-2.993-1.18-.266-.258-.447-.661-.57-1.108-.32-.032-.64-.049-.96-.05zm-2.525 4.013c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zm5 0c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zM7.635 5.087c-1.05.102-1.935.438-2.385.906-.975 1.037-.765 3.668-.21 4.224.405.394 1.17.657 1.995.657h.09c.649-.013 1.785-.176 2.73-1.11.435-.41.705-1.433.675-2.47-.03-.834-.27-1.52-.63-1.813-.39-.336-1.275-.482-2.265-.394zm6.465.394c-.36.292-.6.98-.63 1.813-.03 1.037.24 2.06.675 2.47.968.957 2.136 1.104 2.776 1.11h.044c.825 0 1.59-.263 1.995-.657.555-.556.765-3.187-.21-4.224-.45-.468-1.335-.804-2.385-.906-.99-.088-1.875.058-2.265.394zM12 7.615c-.24 0-.525.015-.84.044.03.16.045.336.06.526l-.001.159a2.94 2.94 0 01-.014.25c.225-.022.425-.027.612-.028h.366c.187 0 .387.006.612.028-.015-.146-.015-.277-.015-.409.015-.19.03-.365.06-.526a9.29 9.29 0 00-.84-.044z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Copilot (Promptu)</div>
      <span class="agent-scheme">vscode://ms-promptu.promptu</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>GitHub Copilot via the <a href="https://github.com/microsoft/promptu">ms-promptu.promptu</a> VS Code extension. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>copilot</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#007ACC;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg height="24" width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M70.912 99.317a6.223 6.223 0 0 0 4.96-.19l20.589-9.907A6.25 6.25 0 0 0 100 83.587V16.413a6.25 6.25 0 0 0-3.54-5.632L75.874.874a6.226 6.226 0 0 0-7.104 1.21L29.355 38.04 12.187 25.01a4.162 4.162 0 0 0-5.318.236l-5.506 5.009a4.168 4.168 0 0 0-.004 6.162L16.247 50 1.36 63.583a4.168 4.168 0 0 0 .004 6.162l5.506 5.01a4.162 4.162 0 0 0 5.318.236l17.168-13.032L68.77 97.917a6.217 6.217 0 0 0 2.143 1.4ZM75.015 27.3 45.11 50l29.906 22.701V27.3Z"/></svg>
    </div>
    <div>
      <div class="agent-name">VS Code</div>
      <span class="agent-scheme">vscode://file</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>Opens the folder (via <code>cwd</code>) or just VS Code. No built-in prompt parameter. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>vscode</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#24A17B;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg height="24" width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M70.912 99.317a6.223 6.223 0 0 0 4.96-.19l20.589-9.907A6.25 6.25 0 0 0 100 83.587V16.413a6.25 6.25 0 0 0-3.54-5.632L75.874.874a6.226 6.226 0 0 0-7.104 1.21L29.355 38.04 12.187 25.01a4.162 4.162 0 0 0-5.318.236l-5.506 5.009a4.168 4.168 0 0 0-.004 6.162L16.247 50 1.36 63.583a4.168 4.168 0 0 0 .004 6.162l5.506 5.01a4.162 4.162 0 0 0 5.318.236l17.168-13.032L68.77 97.917a6.217 6.217 0 0 0 2.143 1.4ZM75.015 27.3 45.11 50l29.906 22.701V27.3Z"/></svg>
    </div>
    <div>
      <div class="agent-name">VS Code Insiders</div>
      <span class="agent-scheme">vscode-insiders://file</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>VS Code Insiders build. Same URL patterns as VS Code but with the <code>vscode-insiders://</code> scheme.</p>
  <p><strong>AgentId:</strong> <code>vscode-insiders</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#1348DC;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg height="24" width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none"><g clip-path="url(#zed-clip)"><path fill="currentColor" fill-rule="evenodd" d="M9 6a3 3 0 0 0-3 3v66H0V9a9 9 0 0 1 9-9h80.379c4.009 0 6.016 4.847 3.182 7.682L43.055 57.187H57V51h6v7.688a4.5 4.5 0 0 1-4.5 4.5H37.055L26.743 73.5H73.5V36h6v37.5a6 6 0 0 1-6 6H20.743L10.243 90H87a3 3 0 0 0 3-3V21h6v66a9 9 0 0 1-9 9H6.621c-4.009 0-6.016-4.847-3.182-7.682L52.757 39H39v6h-6v-7.5a4.5 4.5 0 0 1 4.5-4.5h21.257l10.5-10.5H22.5V60h-6V22.5a6 6 0 0 1 6-6h52.757L85.757 6H9Z" clip-rule="evenodd"/></g><defs><clipPath id="zed-clip"><path fill="#fff" d="M0 0h96v96H0z"/></clipPath></defs></svg>
    </div>
    <div>
      <div class="agent-name">Zed</div>
      <span class="agent-scheme">zed://settings</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>Zed editor. Deep links only support settings/SSH/git — no prompt parameter. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>zed</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg height="24" width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor"/><path fill="white" d="M7 9l4 3-4 3V9zm5 6h5v1.5h-5V15z"/></svg>
    </div>
    <div>
      <div class="agent-name">Warp</div>
      <span class="agent-scheme">warp://action/new_window</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>Warp terminal. Opens a new window at <code>cwd</code> if provided. No AI prompt passing. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>warp</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#6C3FC5;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M2.84 2a1.273 1.273 0 100 2.547h14.107a1.273 1.273 0 100-2.547H2.84zM7.935 5.33a1.273 1.273 0 000 2.548H22.04a1.274 1.274 0 000-2.547H7.935zM3.624 9.935c0-.704.57-1.274 1.274-1.274h14.106a1.274 1.274 0 010 2.547H4.898c-.703 0-1.274-.57-1.274-1.273zM1.273 12.188a1.273 1.273 0 100 2.547H15.38a1.274 1.274 0 000-2.547H1.273zM3.624 16.792c0-.704.57-1.274 1.274-1.274h14.106a1.273 1.273 0 110 2.547H4.898c-.703 0-1.274-.57-1.274-1.273zM13.029 18.849a1.273 1.273 0 100 2.547h9.698a1.273 1.273 0 100-2.547h-9.698z" fill-opacity=".3"></path><path d="M2.84 2a1.273 1.273 0 100 2.547h10.287a1.274 1.274 0 000-2.547H2.84zM7.935 5.33a1.273 1.273 0 000 2.548H18.22a1.274 1.274 0 000-2.547H7.935zM3.624 9.935c0-.704.57-1.274 1.274-1.274h10.286a1.273 1.273 0 010 2.547H4.898c-.703 0-1.274-.57-1.274-1.273zM1.273 12.188a1.273 1.273 0 100 2.547H11.56a1.274 1.274 0 000-2.547H1.273zM3.624 16.792c0-.704.57-1.274 1.274-1.274h10.286a1.273 1.273 0 110 2.547H4.898c-.703 0-1.274-.57-1.274-1.273zM13.029 18.849a1.273 1.273 0 100 2.547h5.78a1.273 1.273 0 100-2.547h-5.78z"></path></svg>
    </div>
    <div>
      <div class="agent-name">LM Studio</div>
      <span class="agent-scheme">lmstudio://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>LM Studio local model runner. The <code>lmstudio://</code> scheme only supports MCP server installs — no prompt parameter.</p>
  <p><strong>AgentId:</strong> <code>lmstudio</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#FF9900;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M6.763 11.212c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.375 6.18 6.18 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.39-.384-.59-.894-.59-1.533 0-.678.24-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272-.09.04-.184.075-.28.104a.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167 4.577 4.577 0 011.005-.36 4.84 4.84 0 011.246-.151c.95 0 1.644.216 2.091.647.44.43.662 1.085.662 1.963v2.586h.016zm-3.24 1.214c.263 0 .534-.048.822-.144a1.78 1.78 0 00.758-.51 1.27 1.27 0 00.272-.512c.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 6.726a1.398 1.398 0 01-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 01.32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 01.311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 01-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 01-.303.08h-.687c-.15 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32L12.32 7.747l-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08l-.686.001zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 01-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.32.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 01-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .36.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 01.24.2.43.43 0 01.071.263v.375c0 .168-.064.256-.184.256a.83.83 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.16.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926a2.157 2.157 0 01-.583.703c-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167z"></path><path d="M.378 15.475c3.384 1.963 7.56 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.44-.2.814.287.383.607-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351zm23.531-.2c.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151l.175-.439c.343-.88.802-2.198.52-2.555-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Kiro</div>
      <span class="agent-scheme">kiro://file</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>AWS Kiro IDE (VS Code fork). URI handlers are <a href="https://github.com/kirodotdev/Kiro/issues/4871">broken as of early 2026</a>. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>kiro</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#6B4FBB;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M16 6H8v12h8V6zm4 16H4V2h16v20z"></path></svg>
    </div>
    <div>
      <div class="agent-name">OpenCode</div>
      <span class="agent-scheme">opencode://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>SST OpenCode terminal agent. URL scheme is not yet implemented — prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>opencode</code></p>
</div>

</div>

## IETF draft {#ietf-draft}

<div class="agent-grid">

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#475569;padding:4px;border-radius:6px;color:white;font-size:24px;line-height:0">
      <svg fill="currentColor" fill-rule="evenodd" height="24" style="flex:none;line-height:1" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M23.696 12.056h-8.825a.283.283 0 01-.246-.425l4.413-7.643a.283.283 0 00-.246-.425l-9.018.005a.567.567 0 00-.49.283L.037 19.863a.283.283 0 00.246.425h9.015c.203 0 .39-.108.491-.284l4.325-7.49a.283.283 0 01.49 0l4.413 7.644c.11.188.382.188.491 0l4.433-7.677a.283.283 0 00-.246-.425z"></path></svg>
    </div>
    <div>
      <div class="agent-name">Agent (IETF Draft)</div>
      <span class="agent-scheme">agent://localhost/task</span>
    </div>
  </div>
  <span class="agent-badge draft">Draft</span>
  <p>The <a href="https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/"><code>agent://</code> URI scheme</a> from <em>draft-narvaneni-agent-uri</em>. Revision 03 is active until October 2026. Individual submission — no working group, no RFC. No tools implement it yet.</p>
  <p><strong>AgentId:</strong> <code>agent</code></p>
</div>

</div>

## Agent collections

```ts
import {
  ALL_AGENT_IDS,          // all 17 agents
  PROMPT_CAPABLE_AGENT_IDS, // 8 agents that accept prompt via URL
  BADGE_AGENT_IDS,        // badge-safe prompt-link agents
  DEFAULT_AGENT_ID,       // claude-cli
  DEFAULT_AGENT_IDS,      // recommended picker set
} from 'open-in-agent';
```

| Constant | Agents |
|----------|--------|
| `ALL_AGENT_IDS` | All 17 |
| `PROMPT_CAPABLE_AGENT_IDS` | claude-cli, claude-vscode, claude, cursor, codex, windsurf, jetbrains, bolt |
| `BADGE_AGENT_IDS` | claude-cli, claude-vscode, claude, cursor, codex, windsurf, jetbrains, bolt |
| `DEFAULT_AGENT_ID` | claude-cli |
| `DEFAULT_AGENT_IDS` | claude-cli, claude-vscode, claude, cursor, codex, windsurf, bolt |
