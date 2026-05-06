import { AGENTS, type AgentId } from './agents';

export function buildAgentUrl(agent: AgentId, prompt: string, cwd?: string): string {
  return AGENTS[agent].buildUrl({ prompt, cwd });
}
