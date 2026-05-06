import { AGENTS, getDefaultBadgeLabel, isBadgeAgentId } from './agents';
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
    if (char === ' ') width += 3.2;
    else if (char >= 'A' && char <= 'Z') width += 7.1;
    else if (char >= '0' && char <= '9') width += 6.4;
    else width += 5.9;
  }
  return Math.ceil(width);
}

function escapeSvgText(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildAgentBadgeSvg(agentId: BadgeAgentId, options: AgentBadgeOptions = {}): string {
  if (!isBadgeAgentId(agentId)) {
    throw new Error(`Badges only support prompt-link agents: ${agentId}`);
  }

  const agent = AGENTS[agentId];
  const label = options.label ?? getDefaultBadgeLabel(agentId);
  const color = options.color ?? agent.color;
  const textColor = options.textColor ?? agent.textColor;
  const iconVariant = options.iconVariant ?? 'mono';
  const icon = options.showIcon === false
    ? undefined
    : getAgentIconSvg(agentId, iconVariant);
  const isColorIcon = iconVariant === 'color';

  const showLabel = options.showLabel !== false || !icon;
  const visibleLabel = showLabel ? label : '';
  const textBoxWidth = visibleLabel ? textWidth(visibleLabel) + 14 : 0;
  const iconBoxWidth = icon ? (isColorIcon ? 28 : 22) : 0;
  const width = Math.max(24, iconBoxWidth + textBoxWidth);
  const textX = iconBoxWidth + Math.round(textBoxWidth / 2);
  const escapedLabel = escapeSvgText(label);
  const escapedVisibleLabel = escapeSvgText(visibleLabel);
  const iconX = visibleLabel
    ? (isColorIcon ? 5 : 6)
    : Math.round((width - (isColorIcon ? 18 : 14)) / 2);
  const iconMarkup = !icon
    ? ''
    : isColorIcon
      ? `<g transform="translate(${iconX} 3)"><rect width="18" height="18" rx="4" fill="#fff"/><g transform="translate(3 3)" style="color:${agent.color};font-size:12px">${icon}</g></g>`
      : `<g transform="translate(${iconX} 5)" style="color:${textColor};font-size:14px">${icon}</g>`;
  const labelMarkup = visibleLabel
    ? `<text x="${textX}" y="16.5" text-anchor="middle" fill="${textColor}" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-size="11" font-weight="600" letter-spacing="0">${escapedVisibleLabel}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="24" role="img" aria-label="${escapedLabel}">
  <title>${escapedLabel}</title>
  <rect width="${width}" height="24" rx="4" fill="${color}"/>
  ${iconMarkup}
  ${labelMarkup}
</svg>`;
}
