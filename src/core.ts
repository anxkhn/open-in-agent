import {
  AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  buildPromptContent,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
  isBadgeAgentId,
} from './agents';
import type { AgentId, BadgeAgentId, OpenOptions } from './types';

/** Returns the deep-link (or web) URL for the given agent and options. */
export function buildAgentUrl(agent: AgentId, options: OpenOptions): string {
  return AGENTS[agent].buildUrl(options);
}

/**
 * Opens the given agent.
 *
 * - Web agents (`isWebUrl: true`) open in a new browser tab.
 * - For agents that don't support passing a prompt via URL, the prompt is
 *   copied to the clipboard first so the user can paste it after the app opens.
 *
 * Returns `{ url, copied }`:
 * - `url`: the URL that was navigated to (or opened)
 * - `copied`: true if the prompt was also written to the clipboard
 */
export async function openInAgent(
  agent: AgentId,
  options: OpenOptions,
): Promise<{ url: string; copied: boolean }> {
  const def = AGENTS[agent];
  const url = def.buildUrl(options);
  let copied = false;

  if (!def.supportsPromptUrl && typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(buildPromptContent(options));
      copied = true;
    } catch {}
  }

  if (typeof window !== 'undefined') {
    if (def.isWebUrl) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = url;
    }
  }

  return { url, copied };
}

/** Returns the full prompt string (with payload + callbackUrl appended). */
export function getEffectivePrompt(options: OpenOptions): string {
  return buildPromptContent(options);
}

/**
 * Builds a Cursor file or folder deep link.
 * - File:   `cursor://file/<path>:<line>:<col>`
 * - Folder: `cursor://file/<path>/`   (pass no line/col and end with /)
 */
export function buildCursorFileUrl(
  absolutePath: string,
  line?: number,
  column?: number,
): string {
  if (line !== undefined) {
    return `cursor://file/${absolutePath}:${line}${column !== undefined ? `:${column}` : ''}`;
  }
  const sep = absolutePath.endsWith('/') ? '' : '/';
  return `cursor://file/${absolutePath}${sep}`;
}

/**
 * Builds a VS Code file or folder deep link.
 * Pass `scheme` as `'vscode-insiders'` for VS Code Insiders.
 * - File:   `vscode://file/<path>:<line>:<col>`
 * - Folder: `vscode://file/<path>/`
 */
export function buildVSCodeFileUrl(
  absolutePath: string,
  line?: number,
  column?: number,
  scheme: 'vscode' | 'vscode-insiders' = 'vscode',
): string {
  if (line !== undefined) {
    return `${scheme}://file/${absolutePath}:${line}${column !== undefined ? `:${column}` : ''}`;
  }
  const sep = absolutePath.endsWith('/') ? '' : '/';
  return `${scheme}://file/${absolutePath}${sep}`;
}

/**
 * Builds a Codex deep link to an existing thread.
 */
export function buildCodexThreadUrl(threadId: string): string {
  return `codex://threads/${threadId}`;
}

export {
  AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
  isBadgeAgentId,
};
export type { AgentId, BadgeAgentId, OpenOptions };
