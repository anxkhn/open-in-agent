<script setup lang="ts">
import { computed, ref } from 'vue';
import { AGENTS, buildPromptContent, getDefaultAgentLabel, type AgentId } from '../agents';

const props = withDefaults(defineProps<{
  agent: AgentId;
  prompt: string;
  theme?: 'colorful' | 'mono' | 'inherit';
  label?: string;
  cwd?: string;
  payload?: Record<string, unknown>;
  callbackUrl?: string;
  showIcon?: boolean;
}>(), { theme: 'colorful', showIcon: true });

const emit = defineEmits<{ open: [agent: AgentId, url: string, copied: boolean] }>();

const def = computed(() => AGENTS[props.agent]);
const displayLabel = computed(() => props.label || getDefaultAgentLabel(props.agent));
const openOptions = computed(() => ({
  prompt: props.prompt,
  cwd: props.cwd,
  payload: props.payload,
  callbackUrl: props.callbackUrl,
}));
const url = computed(() => def.value.buildUrl(openOptions.value));
const iconSvg = computed(() => (
  props.theme === 'colorful' ? def.value.icons.color : def.value.icons.mono
));
const justCopied = ref(false);

async function handleClick() {
  let copied = false;
  if (!def.value.supportsPrompt && props.prompt) {
    try { await navigator.clipboard.writeText(buildPromptContent(openOptions.value)); copied = true; } catch {}
  }
  if (def.value.isWebUrl) {
    window.open(url.value, '_blank', 'noopener');
  } else {
    window.location.href = url.value;
  }
  if (copied) {
    justCopied.value = true;
    setTimeout(() => { justCopied.value = false; }, 2000);
  }
  emit('open', props.agent, url.value, copied);
}
</script>

<template>
  <button
    class="agent-btn"
    :class="[`theme-${theme}`]"
    :style="theme === 'colorful' ? { '--agent-color': def.color } : {}"
    @click="handleClick"
    :title="justCopied ? 'Prompt copied to clipboard' : displayLabel"
  >
    <span v-if="showIcon" class="agent-icon" v-html="iconSvg" />
    <span class="btn-label">{{ justCopied ? 'Copied!' : displayLabel }}</span>
    <span v-if="!def.supportsPrompt && !justCopied" class="clipboard-hint" title="Prompt will be copied to clipboard">
      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" opacity="0.6">
        <path d="M4 2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h1V2zm2 1h4V2a.5.5 0 0 0-.5-.5h-3A.5.5 0 0 0 6 2v1z"/>
      </svg>
    </span>
  </button>
</template>

<style scoped>
.agent-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 7px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  font-family: 'Instrument Sans', sans-serif;
  letter-spacing: 0;
  cursor: pointer;
  transition:
    background-color var(--motion-fast) var(--motion-ease),
    border-color var(--motion-fast) var(--motion-ease),
    transform var(--motion-fast) var(--motion-ease-out),
    opacity var(--motion-fast) var(--motion-ease);
  white-space: nowrap;
  line-height: 1;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

@media (hover: hover) and (pointer: fine) {
  .agent-btn:hover { transform: translateY(-1px); }
}

.agent-btn:active { transform: scale(0.97); }

.theme-colorful {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-divider);
}

.theme-colorful:hover {
  background: var(--vp-c-bg-soft);
  border-color: var(--vp-c-divider);
}

.agent-icon {
  display: inline-flex;
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 16px;
  line-height: 0;
}

.theme-colorful .agent-icon {
  color: var(--agent-color);
}

.agent-icon :deep(svg) {
  width: 16px;
  height: 16px;
  display: block;
}

.theme-mono {
  background: #111;
  color: #f0f0f0;
  border-color: #333;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  letter-spacing: 0;
  font-weight: 400;
}

.theme-inherit {
  background: transparent;
  color: inherit;
  border-color: currentColor;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
}

.clipboard-hint {
  display: inline-flex;
  align-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .agent-btn {
    transition: none;
  }

  .agent-btn:hover,
  .agent-btn:active {
    transform: none;
  }
}
</style>
