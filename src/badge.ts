import { AGENTS, isBadgeAgentId } from './agents';
import { getAgentIconSvg, type AgentIconVariant } from './icons';
import type { BadgeAgentId } from './types';

export { BADGE_AGENT_IDS, isBadgeAgentId } from './agents';
export type { BadgeAgentId } from './types';

export interface AgentBadgeOptions {
  /** Override badge text. Defaults to "Open in <Agent Name>". */
  label?: string;
  /** Override badge background. Defaults to the agent brand color. */
  color?: string;
  /** Override badge foreground. Defaults to the agent text color. */
  textColor?: string;
  /** Show the agent icon in the badge. Default: true. */
  showIcon?: boolean;
  /** Show the text label. Default: true. If both icon and label are hidden, the label is kept. */
  showLabel?: boolean;
  /** Icon render mode. Defaults to "mono" for readable badges. */
  iconVariant?: AgentIconVariant;
}

function textWidth(text: string): number {
  let width = 0;
  for (const char of text) {
    if (char === ' ') width += 3.5;
    else if (char >= 'A' && char <= 'Z') width += 7.8;
    else if (char >= '0' && char <= '9') width += 7;
    else width += 6.5;
  }
  return Math.ceil(width);
}

function escapeSvgText(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function buildAgentBadgeSvg(agentId: BadgeAgentId, options: AgentBadgeOptions = {}): string {
  if (!isBadgeAgentId(agentId)) {
    throw new Error(`Badges only support prompt-link agents: ${agentId}`);
  }

  const agent = AGENTS[agentId];
  const label = options.label ?? `Open in ${agent.name}`;
  const color = options.color ?? agent.color;
  const textColor = options.textColor ?? agent.textColor;
  const icon = options.showIcon === false
    ? undefined
    : getAgentIconSvg(agentId, options.iconVariant ?? 'mono');
  const iconColor = options.iconVariant === 'color' ? agent.color : textColor;

  const showLabel = options.showLabel !== false || !icon;
  const visibleLabel = showLabel ? label : '';
  const textBoxWidth = visibleLabel ? textWidth(visibleLabel) + 24 : 0;
  const iconBoxWidth = icon ? 28 : 0;
  const width = Math.max(28, iconBoxWidth + textBoxWidth);
  const textX = iconBoxWidth + Math.round(textBoxWidth / 2);
  const escapedLabel = escapeSvgText(label);
  const escapedVisibleLabel = escapeSvgText(visibleLabel);
  const iconX = visibleLabel ? 8 : Math.round((width - 16) / 2);
  const iconMarkup = icon
    ? `<g transform="translate(${iconX} 6)" style="color:${iconColor};font-size:16px">${icon}</g>`
    : '';
  const labelMarkup = visibleLabel
    ? `<text x="${textX}" y="19" text-anchor="middle" fill="${textColor}" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-size="12" font-weight="600" letter-spacing="0">${escapedVisibleLabel}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="28" role="img" aria-label="${escapedLabel}">
  <title>${escapedLabel}</title>
  <rect width="${width}" height="28" rx="4" fill="${color}"/>
  ${iconMarkup}
  ${labelMarkup}
</svg>`;
}
