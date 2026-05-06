import type { CSSProperties } from 'react';
import type { Theme } from './types';

export interface ButtonStyles {
  container: CSSProperties;
  button: CSSProperties;
  iconWrapper: CSSProperties;
  label: CSSProperties;
  chevron: CSSProperties;
  dropdown: CSSProperties;
  dropdownItem: CSSProperties;
  dropdownItemHover: CSSProperties;
}

export function getButtonStyles(
  theme: Theme,
  agentColor: string,
  agentTextColor: string,
): ButtonStyles {
  const base: ButtonStyles = {
    container: {
      position: 'relative',
      display: 'inline-flex',
    },
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      border: 'none',
      cursor: 'pointer',
      userSelect: 'none',
      textDecoration: 'none',
      outline: 'none',
      transition: 'opacity 0.15s ease, transform 0.1s ease',
    },
    iconWrapper: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '18px',
      height: '18px',
      flexShrink: 0,
    },
    label: {
      whiteSpace: 'nowrap',
    },
    chevron: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '16px',
      height: '16px',
      flexShrink: 0,
      marginLeft: '2px',
    },
    dropdown: {
      position: 'absolute',
      top: 'calc(100% + 6px)',
      left: '0',
      zIndex: '9999',
      minWidth: '200px',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
    },
    dropdownItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      width: '100%',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'none',
    },
    dropdownItemHover: {},
  };

  if (theme === 'colorful') {
    return {
      ...base,
      button: {
        ...base.button,
        backgroundColor: agentColor,
        color: agentTextColor,
        borderRadius: '6px',
        padding: '8px 14px',
        fontSize: '14px',
        fontWeight: '500',
        fontFamily: 'inherit',
        lineHeight: '1',
      },
      dropdown: {
        ...base.dropdown,
        backgroundColor: '#1e1e2e',
        border: '1px solid rgba(255,255,255,0.08)',
      },
      dropdownItem: {
        ...base.dropdownItem,
        backgroundColor: 'transparent',
        color: '#e0e0e0',
        padding: '10px 14px',
        fontSize: '13px',
        fontFamily: 'inherit',
        transition: 'background 0.12s',
      },
      dropdownItemHover: {
        backgroundColor: 'rgba(255,255,255,0.07)',
      },
    };
  }

  if (theme === 'mono') {
    return {
      ...base,
      button: {
        ...base.button,
        backgroundColor: '#0d0d0d',
        color: '#f0f0f0',
        borderRadius: '4px',
        padding: '8px 14px',
        fontSize: '13px',
        fontWeight: '400',
        fontFamily: '"ui-monospace", "SFMono-Regular", "Menlo", "Consolas", monospace',
        lineHeight: '1',
        border: '1px solid #2a2a2a',
      },
      dropdown: {
        ...base.dropdown,
        backgroundColor: '#111111',
        border: '1px solid #2a2a2a',
      },
      dropdownItem: {
        ...base.dropdownItem,
        backgroundColor: 'transparent',
        color: '#cccccc',
        padding: '9px 14px',
        fontSize: '12px',
        fontFamily: '"ui-monospace", "SFMono-Regular", "Menlo", "Consolas", monospace',
        transition: 'background 0.12s',
      },
      dropdownItemHover: {
        backgroundColor: '#1e1e1e',
      },
    };
  }

  // inherit theme
  return {
    ...base,
    button: {
      ...base.button,
      backgroundColor: 'transparent',
      color: 'inherit',
      borderRadius: '4px',
      padding: '0.45em 0.9em',
      fontSize: 'inherit',
      fontWeight: 'inherit',
      fontFamily: 'inherit',
      lineHeight: 'inherit',
      border: '1px solid currentColor',
    },
    dropdown: {
      ...base.dropdown,
      backgroundColor: 'Canvas',
      border: '1px solid ButtonBorder',
      color: 'CanvasText',
    },
    dropdownItem: {
      ...base.dropdownItem,
      backgroundColor: 'transparent',
      color: 'inherit',
      padding: '0.4em 0.8em',
      fontSize: 'inherit',
      fontFamily: 'inherit',
      transition: 'background 0.12s',
    },
    dropdownItemHover: {
      backgroundColor: 'rgba(128,128,128,0.1)',
    },
  };
}
