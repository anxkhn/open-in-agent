import type { AgentDefinition, AgentId, OpenOptions } from './types';

function buildPromptText(options: OpenOptions): string {
  let text = options.prompt;

  if (options.payload) {
    text +=
      '\n\n---\nContext:\n```json\n' +
      JSON.stringify(options.payload, null, 2) +
      '\n```';
  }

  if (options.callbackUrl) {
    text += '\n\nWhen the task is complete, POST the result to: ' + options.callbackUrl;
  }

  return text;
}

/** URL-encodes the full prompt text. */
function enc(options: OpenOptions): string {
  return encodeURIComponent(buildPromptText(options));
}

// ─── Icons ───────────────────────────────────────────────────────────────────
// Real brand marks sourced from svgl.app. Single-color marks use currentColor
// so they inherit the button's text color. Multi-color marks keep brand colors.
// IDs are namespaced (jb-*, zed-*) to prevent conflicts when multiple icons
// appear on the same page.

const ICONS: Record<AgentId, string> = {
  // Anthropic mark — filled with Claude brand orange
  claude: `<svg fill="#D97757" fill-rule="evenodd" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z"/></svg>`,

  // Anthropic mark — currentColor (adapts to button theme)
  'claude-cli': `<svg fill="currentColor" fill-rule="evenodd" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z"/></svg>`,

  // VS Code chevron shape — Claude orange tint indicates Claude extension
  'claude-vscode': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path fill="#CC785C" fill-rule="evenodd" d="M70.912 99.317a6.223 6.223 0 0 0 4.96-.19l20.589-9.907A6.25 6.25 0 0 0 100 83.587V16.413a6.25 6.25 0 0 0-3.54-5.632L75.874.874a6.226 6.226 0 0 0-7.104 1.21L29.355 38.04 12.187 25.01a4.162 4.162 0 0 0-5.318.236l-5.506 5.009a4.168 4.168 0 0 0-.004 6.162L16.247 50 1.36 63.583a4.168 4.168 0 0 0 .004 6.162l5.506 5.01a4.162 4.162 0 0 0 5.318.236l17.168-13.032L68.77 97.917a6.217 6.217 0 0 0 2.143 1.4ZM75.015 27.3 45.11 50l29.906 22.701V27.3Z"/></svg>`,

  // Cursor hexagonal logo — fill inlined from cursor_light.svg
  cursor: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 466.73 532.09"><path fill="currentColor" d="M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z"/></svg>`,

  // OpenAI spinning gear mark
  codex: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 260"><path fill="currentColor" d="M239.184 106.203a64.716 64.716 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.716 64.716 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.665 64.665 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.767 64.767 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483Zm-97.56 136.338a48.397 48.397 0 0 1-31.105-11.255l1.535-.87 51.67-29.825a8.595 8.595 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601Zm-104.466-44.61a48.345 48.345 0 0 1-5.781-32.589l1.534.921 51.722 29.826a8.339 8.339 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803ZM23.549 85.38a48.499 48.499 0 0 1 25.58-21.333v61.39a8.288 8.288 0 0 0 4.195 7.316l62.874 36.272-21.845 12.636a.819.819 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405v.256Zm179.466 41.695-63.08-36.63L161.73 77.86a.819.819 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.544 8.544 0 0 0-4.4-7.213Zm21.742-32.69-1.535-.922-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.716.716 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391v.205ZM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87-51.67 29.825a8.595 8.595 0 0 0-4.246 7.367l-.051 72.697Zm11.868-25.58 28.138-16.217 28.188 16.218v32.434l-28.086 16.218-28.188-16.218-.052-32.434Z"/></svg>`,

  // Windsurf W mark — currentColor
  windsurf: `<svg viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M897.246 286.869H889.819C850.735 286.808 819.017 318.46 819.017 357.539V515.589C819.017 547.15 792.93 572.716 761.882 572.716C743.436 572.716 725.02 563.433 714.093 547.85L552.673 317.304C539.28 298.16 517.486 286.747 493.895 286.747C457.094 286.747 423.976 318.034 423.976 356.657V515.619C423.976 547.181 398.103 572.746 366.842 572.746C348.335 572.746 329.949 563.463 319.021 547.881L138.395 289.882C134.316 284.038 125.154 286.93 125.154 294.052V431.892C125.154 438.862 127.285 445.619 131.272 451.34L309.037 705.2C319.539 720.204 335.033 731.344 352.9 735.392C397.616 745.557 438.77 711.135 438.77 667.278V508.406C438.77 476.845 464.339 451.279 495.904 451.279H495.995C515.02 451.279 532.857 460.562 543.785 476.145L705.235 706.661C718.659 725.835 739.327 737.218 763.983 737.218C801.606 737.218 833.841 705.9 833.841 667.308V508.376C833.841 476.815 859.41 451.249 890.975 451.249H897.276C901.233 451.249 904.43 448.053 904.43 444.097V294.021C904.43 290.065 901.233 286.869 897.276 286.869H897.246Z"/></svg>`,

  // JetBrains rainbow gradient mark (IDs prefixed jb- to prevent page conflicts)
  jetbrains: `<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" viewBox="0 0 256 257"><defs><linearGradient x1="25.2%" y1="43.3%" x2="99.2%" y2="67.4%" id="jb-a"><stop stop-color="#FE2857" offset="21%"/><stop stop-color="#293896" offset="100%"/></linearGradient><linearGradient x1="2.3%" y1="77.1%" x2="90.7%" y2="24.1%" id="jb-b"><stop stop-color="#FE2857" offset="0%"/><stop stop-color="#FE2857" offset="1%"/><stop stop-color="#FF318C" offset="86%"/></linearGradient><linearGradient x1="6.3%" y1="13.9%" x2="94.6%" y2="87.7%" id="jb-c"><stop stop-color="#FF318C" offset="2%"/><stop stop-color="#FE2857" offset="21%"/><stop stop-color="#FDB60D" offset="86%"/></linearGradient><linearGradient x1="91.1%" y1="27.7%" x2="2%" y2="68.6%" id="jb-d"><stop stop-color="#FDB60D" offset="1%"/><stop stop-color="#FCF84A" offset="86%"/></linearGradient></defs><path d="M112.7 117.4 42 57.6a25.6 25.6 0 1 0-24.8 43.9h.3l.7.2 89 27.1a6 6 0 0 0 2 .4 6.4 6.4 0 0 0 3.3-11.8Z" fill="url(#jb-a)"/><path d="M126.8 18.7A18.6 18.6 0 0 0 98 3L11.8 55.4a25.6 25.6 0 1 0 30.6 41l77.3-63 .6-.5c4.1-3.6 6.5-8.7 6.5-14.2Z" fill="url(#jb-b)"/><path d="M252.2 131.5 121.4 5.5A18.6 18.6 0 1 0 96 32.8l.2.3 139 117a12.6 12.6 0 0 0 17-18.6Z" fill="url(#jb-c)"/><path d="M256 140.6a12.6 12.6 0 0 0-20-10.3L77.9 207.7a25.6 25.6 0 1 0 26.4 43.7l146.4-100.5c3.4-2.4 5.4-6.2 5.4-10.3Z" fill="url(#jb-d)"/><path d="M75.8 76.9h102.5v102.4H75.8z"/><path d="M87 160.1h38.4v6.4H87v-6.4Zm-1.6-56.8 2.8-2.7c.6.9 1.5 1.4 2.6 1.5 1 0 1.8-.8 1.8-2.3v-10H97v10c.1 1.7-.5 3.4-1.6 4.6a6 6 0 0 1-4 1.7H91c-2 0-4-.9-5.4-2.5l-.2-.3ZM99 89.7h12.8v3.8h-8.5v2.4h7.6v3.4h-7.6v2.6h8.6v3.7h-13V89.7Zm19 3.9h-4.7v-3.9h14v3.9h-4.8v12.1h-4.4V93.6ZM87.3 112h7.5a6 6 0 0 1 4.4 1.4c.7.7 1 1.7 1 2.6 0 1.6-1 3-2.5 3.6 2 .4 3.3 2 3.2 4 0 2.8-2.2 4.5-6 4.5h-7.6v-16Zm8.5 5c0-1-.7-1.4-2-1.4h-2.2v2.8h2.1c1.4 0 2.1-.5 2.1-1.4Zm-1.5 4.5h-2.7v3h2.8c1.3 0 2-.6 2-1.5s-.5-1.4-1.8-1.5h-.3Zm17.1 6.6-3.2-4.8h-1.5v4.8h-4.4v-16h7.1a7 7 0 0 1 5.2 1.6 5 5 0 0 1 1.4 3.4v.4c.1 2.1-1.2 4.1-3.3 4.9l3.2 4.7 6.3-15.2h4.3l6.8 16.1h-4.8l-1.1-2.9h-6.2l-1.1 3h-8.7Zm13-11-1.9 4.6h3.6l-1.8-4.5ZM109 116h-2.3v3.8h2.4c1.4 0 2.4-.7 2.4-1.9 0-1.3-1-2-2.5-2Zm25-4h4.3v16H134v-16Zm6 0h4.2l5.7 8.6V112h4.4v16h-3.9l-6-8.8v8.8H140v-16Zm15 13.7 2.5-3a8.3 8.3 0 0 0 5.1 2c1.2 0 1.9-.4 1.9-1.1 0-.5-.3-.9-1.4-1.2l-.4-.2h-.3l-.7-.2h-.3l-.7-.2-.6-.2c-2.6-.8-4.4-1.9-4.4-4.6 0-3 2.4-5.1 6.2-5.1 2.4-.1 4.7.7 6.6 2.1l-2.2 3a7.8 7.8 0 0 0-4.4-1.5c-1.1 0-1.6.4-1.6 1s.3.9 1.3 1.2l.5.1.3.1.7.2c3.6.8 5.9 2 5.9 5 0 3.1-2.4 5-6 5h-.5c-2.5.2-5-.6-7-2l-.5-.4Z" fill="#FFF"/></svg>`,

  // GitHub octocat — currentColor
  copilot: `<svg viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" fill-rule="evenodd" d="M512 0C229.12 0 0 229.12 0 512c0 226.56 146.56 417.92 350.08 485.76 25.6 4.48 35.2-10.88 35.2-24.32 0-12.16-.64-52.48-.64-95.36-128.64 23.68-161.92-31.36-172.16-60.16-5.76-14.72-30.72-60.16-52.48-72.32-17.92-9.6-43.52-33.28-.64-33.92 40.32-.64 69.12 37.12 78.72 52.48 46.08 77.44 119.68 55.68 149.12 42.24 4.48-33.28 17.92-55.68 32.64-68.48-113.92-12.8-232.96-56.96-232.96-252.8 0-55.68 19.84-101.76 52.48-137.6-5.12-12.8-23.04-65.28 5.12-135.68 0 0 42.88-13.44 140.8 52.48 40.96-11.52 84.48-17.28 128-17.28s87.04 5.76 128 17.28c97.92-66.56 140.8-52.48 140.8-52.48 28.16 70.4 10.24 122.88 5.12 135.68 32.64 35.84 52.48 81.28 52.48 137.6 0 196.48-119.68 240-233.6 252.8 18.56 16 34.56 46.72 34.56 94.72 0 68.48-.64 123.52-.64 140.8 0 13.44 9.6 29.44 35.2 24.32C877.44 929.92 1024 737.92 1024 512 1024 229.12 794.88 0 512 0" clip-rule="evenodd"/></svg>`,

  // StackBlitz lightning bolt — currentColor
  bolt: `<svg viewBox="0 0 256 368" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid"><path fill="currentColor" d="M109.586 217.013H0L200.34 0l-53.926 150.233H256L55.645 367.246l53.927-150.233z"/></svg>`,

  // VS Code chevron — exact logo shape, no filters (prevents ID conflicts)
  vscode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path fill="#007ACC" fill-rule="evenodd" d="M70.912 99.317a6.223 6.223 0 0 0 4.96-.19l20.589-9.907A6.25 6.25 0 0 0 100 83.587V16.413a6.25 6.25 0 0 0-3.54-5.632L75.874.874a6.226 6.226 0 0 0-7.104 1.21L29.355 38.04 12.187 25.01a4.162 4.162 0 0 0-5.318.236l-5.506 5.009a4.168 4.168 0 0 0-.004 6.162L16.247 50 1.36 63.583a4.168 4.168 0 0 0 .004 6.162l5.506 5.01a4.162 4.162 0 0 0 5.318.236l17.168-13.032L68.77 97.917a6.217 6.217 0 0 0 2.143 1.4ZM75.015 27.3 45.11 50l29.906 22.701V27.3Z"/></svg>`,

  // VS Code Insiders — same shape, Insiders green
  'vscode-insiders': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path fill="#24A17B" fill-rule="evenodd" d="M70.912 99.317a6.223 6.223 0 0 0 4.96-.19l20.589-9.907A6.25 6.25 0 0 0 100 83.587V16.413a6.25 6.25 0 0 0-3.54-5.632L75.874.874a6.226 6.226 0 0 0-7.104 1.21L29.355 38.04 12.187 25.01a4.162 4.162 0 0 0-5.318.236l-5.506 5.009a4.168 4.168 0 0 0-.004 6.162L16.247 50 1.36 63.583a4.168 4.168 0 0 0 .004 6.162l5.506 5.01a4.162 4.162 0 0 0 5.318.236l17.168-13.032L68.77 97.917a6.217 6.217 0 0 0 2.143 1.4ZM75.015 27.3 45.11 50l29.906 22.701V27.3Z"/></svg>`,

  // Zed Z-shaped mark — currentColor (clip-path ID prefixed to avoid conflicts)
  zed: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none"><g clip-path="url(#zed-clip)"><path fill="currentColor" fill-rule="evenodd" d="M9 6a3 3 0 0 0-3 3v66H0V9a9 9 0 0 1 9-9h80.379c4.009 0 6.016 4.847 3.182 7.682L43.055 57.187H57V51h6v7.688a4.5 4.5 0 0 1-4.5 4.5H37.055L26.743 73.5H73.5V36h6v37.5a6 6 0 0 1-6 6H20.743L10.243 90H87a3 3 0 0 0 3-3V21h6v66a9 9 0 0 1-9 9H6.621c-4.009 0-6.016-4.847-3.182-7.682L52.757 39H39v6h-6v-7.5a4.5 4.5 0 0 1 4.5-4.5h21.257l10.5-10.5H22.5V60h-6V22.5a6 6 0 0 1 6-6h52.757L85.757 6H9Z" clip-rule="evenodd"/></g><defs><clipPath id="zed-clip"><path fill="#fff" d="M0 0h96v96H0z"/></clipPath></defs></svg>`,

  // Warp terminal — simplified (full Warp SVG has too many bezier points for inline use)
  warp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor"/><path fill="white" d="M7 9l4 3-4 3V9zm5 6h5v1.5h-5V15z"/></svg>`,

  // LM Studio — not on svgl.app
  lmstudio: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.7V19h8v-3.3A7 7 0 0 0 19 10a7 7 0 0 0-7-7zm-1 14v-1h2v1h-2zm-1.5-3A5 5 0 0 1 7 10a5 5 0 0 1 5-5 5 5 0 0 1 5 5 5 5 0 0 1-2.5 4.3V14h-5v-.7z"/></svg>`,

  // AWS logo — Kiro is an AWS IDE, keeps brand colors (dark navy + orange)
  kiro: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 304 182"><path fill="#252f3e" d="m86 66 2 9c0 3 1 5 3 8v2l-1 3-7 4-2 1-3-1-4-5-3-6c-8 9-18 14-29 14-9 0-16-3-20-8-5-4-8-11-8-19s3-15 9-20c6-6 14-8 25-8a79 79 0 0 1 22 3v-7c0-8-2-13-5-16-3-4-8-5-16-5l-11 1a80 80 0 0 0-14 5h-2c-1 0-2-1-2-3v-5l1-3c0-1 1-2 3-2l12-5 16-2c12 0 20 3 26 8 5 6 8 14 8 25v32zM46 82l10-2c4-1 7-4 10-7l3-6 1-9v-4a84 84 0 0 0-19-2c-6 0-11 1-15 4-3 2-4 6-4 11s1 8 3 11c3 2 6 4 11 4zm80 10-4-1-2-3-23-78-1-4 2-2h10l4 1 2 4 17 66 15-66 2-4 4-1h8l4 1 2 4 16 67 17-67 2-4 4-1h9c2 0 3 1 3 2v2l-1 2-24 78-2 4-4 1h-9l-4-1-1-4-16-65-15 64-2 4-4 1h-9zm129 3a66 66 0 0 1-27-6l-3-3-1-2v-5c0-2 1-3 2-3h2l3 1a54 54 0 0 0 23 5c6 0 11-2 14-4 4-2 5-5 5-9l-2-7-10-5-15-5c-7-2-13-6-16-10a24 24 0 0 1 5-34l10-5a44 44 0 0 1 20-2 110 110 0 0 1 12 3l4 2 3 2 1 4v4c0 3-1 4-2 4l-4-2c-6-2-12-3-19-3-6 0-11 0-14 2s-4 5-4 9c0 3 1 5 3 7s5 4 11 6l14 4c7 3 12 6 15 10s5 9 5 14l-3 12-7 8c-3 3-7 5-11 6l-14 2z"/><path d="M274 144A220 220 0 0 1 4 124c-4-3-1-6 2-4a300 300 0 0 0 263 16c5-2 10 4 5 8z" fill="#f90"/><path d="M287 128c-4-5-28-3-38-1-4 0-4-3-1-5 19-13 50-9 53-5 4 5-1 36-18 51-3 2-6 1-5-2 5-10 13-33 9-38z" fill="#f90"/></svg>`,

  // OpenCode — not on svgl.app
  opencode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path fill="white" d="M7.5 16.5 13 12 7.5 7.5l1.5-1.5 7 6-7 6-1.5-1.5zM14 15.5h4v2h-4v-2z"/></svg>`,

  // IETF agent:// draft — stylised "A" with network link
  agent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 4 19h3l1.6-4h6.8L17 19h3L12 2zm0 5 2.3 5.5H9.7L12 7z"/><path fill="currentColor" d="M8 21h8v1.5H8z" opacity=".5"/><path fill="currentColor" d="M11.25 19h1.5v2h-1.5z" opacity=".5"/></svg>`,
};

// ─── Agent definitions ────────────────────────────────────────────────────────

export const AGENTS: Record<AgentId, AgentDefinition> = {
  // ── Claude Desktop app ──────────────────────────────────────────────────────
  // Docs: https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link
  claude: {
    id: 'claude',
    name: 'Claude',
    scheme: 'claude',
    buildUrl: (options) => {
      const params = new URLSearchParams({ q: buildPromptText(options) });
      if (options.cwd) params.set('folder', options.cwd);
      return `claude://code/new?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#CC785C',
    textColor: '#ffffff',
    icon: ICONS.claude,
  },

  // ── Claude Code CLI ──────────────────────────────────────────────────────────
  // Docs: https://code.claude.com/docs/en/deep-links
  // Param is `q` (not `prompt`). Max 5,000 characters. Not auto-submitted.
  'claude-cli': {
    id: 'claude-cli',
    name: 'Claude Code (CLI)',
    scheme: 'claude-cli',
    buildUrl: (options) => {
      const params = new URLSearchParams({ q: buildPromptText(options) });
      if (options.cwd) params.set('cwd', options.cwd);
      return `claude-cli://open?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#9B5E43',
    textColor: '#ffffff',
    icon: ICONS['claude-cli'],
  },

  // ── Claude Code in VS Code ────────────────────────────────────────────────
  // Docs: https://code.claude.com/docs/en/vs-code
  // Requires the anthropic.claude-code VS Code extension (v1.98.0+)
  'claude-vscode': {
    id: 'claude-vscode',
    name: 'Claude Code (VS Code)',
    scheme: 'vscode',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      return `vscode://anthropic.claude-code/open?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#007ACC',
    textColor: '#ffffff',
    icon: ICONS['claude-vscode'],
  },

  // ── Cursor ─────────────────────────────────────────────────────────────────
  // Docs: https://cursor.com/docs/integrations/deeplinks
  // Prompt URL: cursor://anysphere.cursor-deeplink/prompt?text= (max 8,000 chars)
  // File URL:   cursor://file/<absolute-path>:<line>:<column>
  // Folder URL: cursor://file/<absolute-folder-path>/
  // This buildUrl uses the prompt route. For file/folder links use buildCursorFileUrl().
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    scheme: 'cursor',
    buildUrl: (options) => {
      const params = new URLSearchParams({ text: buildPromptText(options) });
      return `cursor://anysphere.cursor-deeplink/prompt?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#1A1A1A',
    textColor: '#ffffff',
    icon: ICONS.cursor,
  },

  // ── OpenAI Codex desktop app ──────────────────────────────────────────────
  // Official docs: https://developers.openai.com/codex/app/commands
  // Supported deeplinks:
  //   codex://new?prompt=<text>&path=<abs-dir>&originUrl=<git-remote>
  //   codex://threads/new   (alias for codex://new, same params)
  //   codex://threads/<uuid>
  //   codex://settings | codex://skills | codex://automations
  // prompt: sets initial composer text (not auto-submitted)
  // path: absolute local directory — becomes the active workspace
  // originUrl: matches workspace by Git remote URL; path takes precedence
  // Known issue on Windows: URI handler not registered on some installs
  // (github.com/openai/codex/issues/14686, open as of March 2026). macOS: works.
  codex: {
    id: 'codex',
    name: 'Codex',
    scheme: 'codex',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      if (options.cwd) params.set('path', options.cwd);
      return `codex://new?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#0D0D0D',
    textColor: '#ffffff',
    icon: ICONS.codex,
  },

  // ── Windsurf (Codeium) ────────────────────────────────────────────────────
  // Source: https://github.com/Exafunction/codeium/issues/283
  // autoRun is a known broken parameter — user must still press Enter.
  windsurf: {
    id: 'windsurf',
    name: 'Windsurf',
    scheme: 'windsurf',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      if (options.cwd) params.set('folder', options.cwd);
      return `windsurf://cascade/newChat?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#0BC6E3',
    textColor: '#000000',
    icon: ICONS.windsurf,
  },

  // ── JetBrains IDEs via Firebender plugin ─────────────────────────────────
  // Docs: https://docs.firebender.com/integrations/deep-links
  // Requires JetBrains Toolbox + Firebender plugin. Uses `idea` toolTag for
  // IntelliJ IDEA. Other IDEs: pycharm, web-storm, goland, clion, rd, etc.
  jetbrains: {
    id: 'jetbrains',
    name: 'JetBrains',
    scheme: 'jetbrains',
    buildUrl: (options) => {
      const params = new URLSearchParams({
        prompt: buildPromptText(options),
        mode: 'Write',
        newchat: '1',
      });
      if (options.cwd) params.set('project', options.cwd);
      return `jetbrains://idea/firebender/chat?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#FF318C',
    textColor: '#ffffff',
    icon: ICONS.jetbrains,
  },

  // ── GitHub Copilot via Promptu ────────────────────────────────────────────
  // Source: https://github.com/microsoft/promptu
  // Requires the ms-promptu.promptu VS Code extension.
  // `prompt` takes a file/URL location, not raw text — clipboard fallback used.
  copilot: {
    id: 'copilot',
    name: 'Copilot (Promptu)',
    scheme: 'vscode',
    buildUrl: (_options) => `vscode://ms-promptu.promptu`,
    supportsPromptUrl: false,
    color: '#24292F',
    textColor: '#ffffff',
    icon: ICONS.copilot,
  },

  // ── Bolt.new (StackBlitz) ─────────────────────────────────────────────────
  // Source: https://bolt.new/?prompt=<text>
  // Web URL — opens in a new browser tab, not a local desktop app.
  bolt: {
    id: 'bolt',
    name: 'Bolt.new',
    scheme: 'https',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      return `https://bolt.new/?${params.toString()}`;
    },
    supportsPromptUrl: true,
    isWebUrl: true,
    color: '#7C3AED',
    textColor: '#ffffff',
    icon: ICONS.bolt,
  },

  // ── VS Code ───────────────────────────────────────────────────────────────
  // File:   vscode://file/<absolute-path>:<line>:<column>
  // Folder: vscode://file/<absolute-folder-path>/   (trailing slash = open as folder)
  // No built-in prompt parameter — prompt is copied to clipboard.
  vscode: {
    id: 'vscode',
    name: 'VS Code',
    scheme: 'vscode',
    buildUrl: (options) =>
      options.cwd ? `vscode://file/${options.cwd}/` : `vscode://file/`,
    supportsPromptUrl: false,
    color: '#007ACC',
    textColor: '#ffffff',
    icon: ICONS.vscode,
  },

  // ── VS Code Insiders ──────────────────────────────────────────────────────
  // Same URL patterns as VS Code with vscode-insiders:// scheme.
  'vscode-insiders': {
    id: 'vscode-insiders',
    name: 'VS Code Insiders',
    scheme: 'vscode-insiders',
    buildUrl: (options) =>
      options.cwd ? `vscode-insiders://file/${options.cwd}/` : `vscode-insiders://file/`,
    supportsPromptUrl: false,
    color: '#24A17B',
    textColor: '#ffffff',
    icon: ICONS['vscode-insiders'],
  },

  // ── Zed ───────────────────────────────────────────────────────────────────
  // No prompt URL support. Deep links are for settings/SSH/git only.
  zed: {
    id: 'zed',
    name: 'Zed',
    scheme: 'zed',
    buildUrl: (_options) => `zed://settings`,
    supportsPromptUrl: false,
    color: '#084CCF',
    textColor: '#ffffff',
    icon: ICONS.zed,
  },

  // ── Warp terminal ─────────────────────────────────────────────────────────
  // Docs: https://docs.warp.dev/terminal/more-features/uri-scheme
  // No AI prompt passing. Only working directory via `path=`.
  warp: {
    id: 'warp',
    name: 'Warp',
    scheme: 'warp',
    buildUrl: (options) => {
      const params = new URLSearchParams();
      if (options.cwd) params.set('path', options.cwd);
      const qs = params.toString();
      return qs ? `warp://action/new_window?${qs}` : `warp://action/new_window`;
    },
    supportsPromptUrl: false,
    color: '#01A4FF',
    textColor: '#ffffff',
    icon: ICONS.warp,
  },

  // ── LM Studio ─────────────────────────────────────────────────────────────
  // Docs: https://lmstudio.ai/docs/app/mcp/deeplink
  // lmstudio:// only supports MCP server installs. No prompt parameter.
  lmstudio: {
    id: 'lmstudio',
    name: 'LM Studio',
    scheme: 'lmstudio',
    buildUrl: (_options) => `lmstudio://`,
    supportsPromptUrl: false,
    color: '#6C3FC5',
    textColor: '#ffffff',
    icon: ICONS.lmstudio,
  },

  // ── AWS Kiro ──────────────────────────────────────────────────────────────
  // VS Code fork by AWS (mid-2025). URI handlers are broken as of Jan 2026:
  // https://github.com/kirodotdev/Kiro/issues/4871
  kiro: {
    id: 'kiro',
    name: 'Kiro',
    scheme: 'kiro',
    buildUrl: (_options) => `kiro://file/`,
    supportsPromptUrl: false,
    color: '#FF9900',
    textColor: '#000000',
    icon: ICONS.kiro,
  },

  // ── OpenCode ──────────────────────────────────────────────────────────────
  // URL scheme not yet implemented (feature request, Tauri-based desktop app).
  // Source: https://github.com/sst/opencode/issues/6232
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    scheme: 'opencode',
    buildUrl: (options) =>
      `opencode://new?prompt=${enc(options)}`,
    supportsPromptUrl: false,
    color: '#6B4FBB',
    textColor: '#ffffff',
    icon: ICONS.opencode,
  },

  // ── IETF agent:// draft ───────────────────────────────────────────────────
  // Draft: https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/
  // Revision 03 is active until October 2026. Individual submission — no
  // working group, no RFC. No tools implement this scheme yet.
  // URL format follows the draft: agent://<authority>/<path>[?<query>]
  // Using agent://localhost/task as the local authority form.
  agent: {
    id: 'agent',
    name: 'Agent (IETF Draft)',
    scheme: 'agent',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      return `agent://localhost/task?${params.toString()}`;
    },
    supportsPromptUrl: true,
    isDraft: true,
    color: '#475569',
    textColor: '#ffffff',
    icon: ICONS.agent,
  },
};

// ─── Agent collections ────────────────────────────────────────────────────────

/** All agent IDs, ordered by prompt-support capability then alphabetically. */
export const ALL_AGENT_IDS: AgentId[] = [
  'claude',
  'claude-cli',
  'claude-vscode',
  'cursor',
  'codex',
  'windsurf',
  'jetbrains',
  'bolt',
  'copilot',
  'vscode',
  'vscode-insiders',
  'zed',
  'warp',
  'lmstudio',
  'kiro',
  'opencode',
  'agent',
];

/** Agents confirmed to pass the prompt reliably via URL. */
export const PROMPT_CAPABLE_AGENT_IDS: AgentId[] = [
  'claude',
  'claude-cli',
  'claude-vscode',
  'cursor',
  'codex',
  'windsurf',
  'jetbrains',
  'bolt',
];

/** Sensible default set for the multi-agent picker. */
export const DEFAULT_AGENT_IDS: AgentId[] = [
  'claude',
  'claude-cli',
  'cursor',
  'codex',
  'windsurf',
  'bolt',
];

export function getAgent(id: AgentId): AgentDefinition {
  return AGENTS[id];
}

export function buildPromptContent(options: OpenOptions): string {
  return buildPromptText(options);
}
