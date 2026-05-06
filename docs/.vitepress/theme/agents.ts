import {
  AGENTS as SOURCE_AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  buildPromptContent,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
} from '../../../src/agents';
import type { AgentDefinition, AgentId } from '../../../src/types';

export type { AgentId };

export interface AgentDef extends AgentDefinition {
  supportsPrompt: boolean;
}

export const AGENTS = Object.fromEntries(
  ALL_AGENT_IDS.map((id) => [
    id,
    {
      ...SOURCE_AGENTS[id],
      supportsPrompt: SOURCE_AGENTS[id].supportsPromptUrl,
    },
  ]),
) as Record<AgentId, AgentDef>;

export {
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  buildPromptContent,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
};

export const PROMPT_CAPABLE_IDS = PROMPT_CAPABLE_AGENT_IDS.filter(
  (id) => !SOURCE_AGENTS[id].isDraft,
);
