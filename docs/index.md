---
layout: home

hero:
  name: "open-in-agent"
  text: "Open tasks in AI agents with one click"
  tagline: A React button component that opens Claude Code, Cursor, Codex, Windsurf, and more via OS deep links — with the prompt pre-filled.
  actions:
    - theme: brand
      text: Get Started →
      link: /guide
    - theme: alt
      text: All 17 agents
      link: /agents

features:
  - icon: 🔗
    title: 17 agents, one API
    details: Claude Code, Cursor, Codex, Windsurf, JetBrains, Bolt.new, VS Code, Zed, Warp, LM Studio, and more. 8 agents pass the prompt directly via URL.
    link: /agents
    linkText: See all agents

  - icon: 🎨
    title: Three themes
    details: colorful uses each agent's brand color. mono is black-and-white with monospace font. inherit picks up font, size, and color from your page.
    link: /guide#themes
    linkText: See themes

  - icon: 📦
    title: Zero runtime dependencies
    details: The core package has no runtime deps. React 18+ is an optional peer dependency. A framework-agnostic /core export works without React.

  - icon: 🧠
    title: Prompt, payload, callback
    details: Pass a natural language task, structured JSON context, and a webhook URL. The package assembles them into the right format for each agent.
    link: /guide#use-cases
    linkText: See examples

  - icon: 🌐
    title: IETF agent:// draft
    details: Includes the agent:// scheme from draft-narvaneni-agent-uri-03 (active until Oct 2026). Will be wired up when tools start implementing it.
    link: /agents#ietf-draft

  - icon: 🛠️
    title: URL builder helpers
    details: buildCursorFileUrl(), buildVSCodeFileUrl(), buildCodexThreadUrl() and more for building file/folder/thread deep links without the React component.
    link: /api#url-builder-helpers
---

<style>
.VPFeature {
  transition: border-color 0.2s;
}
</style>
