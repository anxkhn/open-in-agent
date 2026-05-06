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
  _agentColor: string,
  _agentTextColor: string,
): ButtonStyles {
  const ease = 'ease';
  const easeOut = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const base: ButtonStyles = {
    container: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'stretch',
    },
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      minHeight: '36px',
      border: '1px solid transparent',
      cursor: 'pointer',
      userSelect: 'none',
      textDecoration: 'none',
      outline: 'none',
      boxSizing: 'border-box',
      transition: `background-color 150ms ${ease}, border-color 150ms ${ease}, transform 120ms ${easeOut}, opacity 120ms ${ease}`,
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
      minWidth: '220px',
      borderRadius: '8px',
      overflow: 'hidden',
      padding: '4px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
      transformOrigin: 'top left',
    },
    dropdownItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      width: '100%',
      minHeight: '34px',
      border: 'none',
      borderRadius: '6px',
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
        backgroundColor: '#ffffff',
        color: '#18181b',
        border: '1px solid #d4d4d8',
        borderRadius: '6px',
        padding: '8px 12px',
        fontSize: '14px',
        fontWeight: '500',
        fontFamily: 'inherit',
        lineHeight: '1',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
      },
      dropdown: {
        ...base.dropdown,
        backgroundColor: '#ffffff',
        border: '1px solid #e4e4e7',
        color: '#18181b',
      },
      dropdownItem: {
        ...base.dropdownItem,
        backgroundColor: 'transparent',
        color: '#18181b',
        padding: '8px 10px',
        fontSize: '13px',
        fontFamily: 'inherit',
        transition: `background-color 120ms ${ease}, transform 120ms ${easeOut}`,
      },
      dropdownItemHover: {
        backgroundColor: '#f4f4f5',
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
        boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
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
        transition: `background-color 120ms ${ease}, transform 120ms ${easeOut}`,
      },
      dropdownItemHover: {
        backgroundColor: '#1e1e1e',
      },
    };
  }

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
      boxShadow: 'none',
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
      transition: `background-color 120ms ${ease}, transform 120ms ${easeOut}`,
    },
    dropdownItemHover: {
      backgroundColor: 'rgba(128,128,128,0.1)',
    },
  };
}
