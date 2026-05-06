import {
  CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AGENTS, DEFAULT_AGENT_ID, buildPromptContent, getDefaultAgentLabel } from '../agents';
import { getAgentIconSvg } from '../icons';
import { getButtonStyles } from '../themes';
import type { AgentId, OpenOptions, Theme } from '../types';

const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

interface OpenInAgentProps extends OpenOptions {
  /**
   * Single agent to use. Shows a plain button that opens the specified agent.
   * If omitted, the `agents` prop applies.
   */
  agent?: AgentId;
  /**
   * List of agents to offer. Renders a split button with a dropdown picker.
   * When neither `agent` nor `agents` is set, the component uses Claude Code.
   * A single-item list behaves like the `agent` prop.
   */
  agents?: AgentId[];
  theme?: Theme;
  /** Button label. Defaults to "Open in <Agent Name>". */
  label?: string;
  /** Show/hide the agent icon inside the button. Default: true. */
  showIcon?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Called after the deep link / web URL is triggered. */
  onOpen?: (agent: AgentId, url: string, copied: boolean) => void;
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(media.matches);

    const handleChange = () => setPrefersReducedMotion(media.matches);
    media.addEventListener?.('change', handleChange);
    return () => media.removeEventListener?.('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

function ChevronIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ width: 12, height: 12 }}
    >
      <path d="M4 6l4 4 4-4H4z" />
    </svg>
  );
}

function AgentIcon({
  svgString,
  size = 18,
  color,
  backgroundColor,
}: {
  svgString: string;
  size?: number;
  color?: string;
  backgroundColor?: string;
}) {
  const boxSize = backgroundColor ? size + 8 : size;
  return (
    <span
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: boxSize,
        height: boxSize,
        borderRadius: backgroundColor ? 5 : undefined,
        backgroundColor,
        flexShrink: 0,
        fontSize: size,
        lineHeight: 0,
        color,
      }}
      dangerouslySetInnerHTML={{ __html: svgString }}
    />
  );
}

async function triggerAgent(
  agentId: AgentId,
  options: OpenOptions,
  onOpen?: (id: AgentId, url: string, copied: boolean) => void,
) {
  const def = AGENTS[agentId];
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

  onOpen?.(agentId, url, copied);
}

function SingleAgentButton({
  agentId,
  options,
  theme = 'colorful',
  label,
  showIcon = true,
  className,
  style,
  onOpen,
  splitRight,
}: {
  agentId: AgentId;
  options: OpenOptions;
  theme?: Theme;
  label?: string;
  showIcon?: boolean;
  className?: string;
  style?: CSSProperties;
  onOpen?: (agent: AgentId, url: string, copied: boolean) => void;
  splitRight?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const def = AGENTS[agentId];
  const displayLabel = label ?? getDefaultAgentLabel(agentId);
  const styles = getButtonStyles(theme, def.color, def.textColor);
  const iconColor = theme === 'colorful' ? def.color : undefined;
  const interactiveTransform = pressed
    ? 'scale(0.97)'
    : hovered
    ? 'translateY(-1px)'
    : undefined;

  return (
    <button
      type="button"
      className={className}
      style={{
        ...styles.button,
        ...(splitRight
          ? { borderTopRightRadius: 0, borderBottomRightRadius: 0 }
          : {}),
        ...(hovered
          ? {
              backgroundColor: theme === 'colorful' ? '#f4f4f5' : undefined,
              opacity: theme === 'colorful' ? undefined : 0.88,
            }
          : {}),
        transform: prefersReducedMotion ? undefined : interactiveTransform,
        transition: prefersReducedMotion ? 'none' : styles.button.transition,
        ...style,
      }}
      onClick={() => triggerAgent(agentId, options, onOpen)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onBlur={() => setPressed(false)}
      aria-label={displayLabel}
    >
      {showIcon && <AgentIcon svgString={getAgentIconSvg(agentId, theme)} color={iconColor} />}
      <span style={styles.label}>{displayLabel}</span>
    </button>
  );
}

function AgentDropdown({
  agentIds,
  theme = 'colorful',
  onSelect,
}: {
  agentIds: AgentId[];
  theme?: Theme;
  onSelect: (agentId: AgentId) => void;
}) {
  const [hoveredId, setHoveredId] = useState<AgentId | null>(null);
  const [entered, setEntered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const primaryId = agentIds[0];
  const styles = getButtonStyles(theme, AGENTS[primaryId].color, AGENTS[primaryId].textColor);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEntered(true);
      return;
    }
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [prefersReducedMotion]);

  return (
    <div
      role="menu"
      style={{
        ...styles.dropdown,
        opacity: entered ? 1 : 0,
        transform: entered ? 'translateY(0) scale(1)' : 'translateY(-4px) scale(0.98)',
        transition: prefersReducedMotion ? 'none' : `opacity 160ms ${EASE_OUT}, transform 160ms ${EASE_OUT}`,
      }}
    >
      {agentIds.map((id) => {
        const def = AGENTS[id];
        return (
          <button
            key={id}
            role="menuitem"
            type="button"
            style={{
              ...styles.dropdownItem,
              ...(hoveredId === id ? styles.dropdownItemHover : {}),
              transform: hoveredId === id && !prefersReducedMotion ? 'translateX(2px)' : undefined,
              transition: prefersReducedMotion ? 'none' : styles.dropdownItem.transition,
            }}
            onClick={() => onSelect(id)}
            onMouseEnter={() => setHoveredId(id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <AgentIcon
              svgString={getAgentIconSvg(id, theme === 'colorful' ? 'mono' : theme)}
              size={14}
              color={theme === 'colorful' ? '#fff' : undefined}
              backgroundColor={theme === 'colorful' ? def.color : undefined}
            />
            <span style={{ flex: 1, textAlign: 'left' }}>{def.name}</span>
            {def.isWebUrl && (
              <span style={{ fontSize: '10px', opacity: 0.45 }}>web</span>
            )}
            {!def.supportsPromptUrl && !def.isWebUrl && (
              <span style={{ fontSize: '10px', opacity: 0.45 }} title="Prompt copied to clipboard">
                clipboard
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function OpenInAgent({
  agent,
  agents,
  theme = 'colorful',
  label,
  showIcon = true,
  className,
  style,
  onOpen,
  prompt,
  payload,
  callbackUrl,
  cwd,
}: OpenInAgentProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const options: OpenOptions = useMemo(
    () => ({ prompt, payload, callbackUrl, cwd }),
    [prompt, payload, callbackUrl, cwd],
  );

  const agentIds: AgentId[] = agent
    ? [agent]
    : agents && agents.length > 0
    ? agents
    : [DEFAULT_AGENT_ID];

  const primaryId = agentIds[0];
  const primaryDef = AGENTS[primaryId];
  const isMulti = agentIds.length > 1;
  const styles = getButtonStyles(theme, primaryDef.color, primaryDef.textColor);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const handleSelect = useCallback(
    (selectedId: AgentId) => {
      setOpen(false);
      triggerAgent(selectedId, options, onOpen);
    },
    [options, onOpen],
  );

  if (!isMulti) {
    return (
      <SingleAgentButton
        agentId={primaryId}
        options={options}
        theme={theme}
        label={label}
        showIcon={showIcon}
        className={className}
        style={style}
        onOpen={onOpen}
      />
    );
  }

  return (
    <div ref={containerRef} style={styles.container}>
      <SingleAgentButton
        agentId={primaryId}
        options={options}
        theme={theme}
        label={label ?? getDefaultAgentLabel(primaryId)}
        showIcon={showIcon}
        onOpen={onOpen}
        splitRight
      />
      <button
        type="button"
        style={{
          ...styles.button,
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
          marginLeft: '-1px',
          minWidth: 36,
          padding: '8px',
          justifyContent: 'center',
          transition: prefersReducedMotion ? 'none' : styles.button.transition,
        }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose agent"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <ChevronIcon />
      </button>
      {open && (
        <AgentDropdown
          agentIds={agentIds}
          theme={theme}
          onSelect={handleSelect}
        />
      )}
    </div>
  );
}
