export { OpenInAgent } from './react/OpenInAgent';

export {
  buildAgentUrl,
  buildCodexThreadUrl,
  buildCursorFileUrl,
  buildVSCodeFileUrl,
  getEffectivePrompt,
  openInAgent,
} from './core';

export { buildAgentBadgeSvg } from './badge';

export { AGENT_ICONS, getAgentIconSvg } from './icons';

export {
  AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  getAgent,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
  isBadgeAgentId,
} from './agents';

export type { AgentBadgeOptions } from './badge';
export type { AgentIconVariant } from './icons';
export type { AgentDefinition, AgentIconSet, AgentId, BadgeAgentId, OpenOptions, Theme } from './types';
