// React component
export { OpenInAgent } from './react/OpenInAgent';

// Core utilities (framework-agnostic)
export {
  buildAgentUrl,
  buildCodexThreadUrl,
  buildCursorFileUrl,
  buildVSCodeFileUrl,
  getEffectivePrompt,
  openInAgent,
} from './core';

// Agent registry
export {
  AGENTS,
  ALL_AGENT_IDS,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  getAgent,
} from './agents';

// Types
export type { AgentDefinition, AgentId, OpenOptions, Theme } from './types';
