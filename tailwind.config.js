/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui'

export default {
  content: [
    './index.html',
    './docs/index.html',
    './fqa/index.html',
    './registry/index.html',
    './src/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bgColor-default)',
        surface: 'var(--bgColor-muted)',
        inset: 'var(--bgColor-inset)',
        elevated: 'var(--bgColor-elevated)',
        fg: 'var(--fgColor-default)',
        muted: 'var(--fgColor-muted)',
        link: 'var(--fgColor-link)',
        accent: 'var(--fgColor-accent)',
        'accent-em': 'var(--bgColor-accent-emphasis)',
        'accent-muted': 'var(--bgColor-accent-muted)',
        success: 'var(--fgColor-success)',
        'success-em': 'var(--bgColor-success-emphasis)',
        'success-muted': 'var(--bgColor-success-muted)',
        done: 'var(--fgColor-done)',
        attention: 'var(--fgColor-attention)',
        danger: 'var(--fgColor-danger)',
        line: 'var(--borderColor-default)',
        'line-muted': 'var(--borderColor-muted)',
        'on-em': 'var(--fgColor-onEmphasis)',
      },
      fontFamily: {
        sans: ['"Inter"', '"Space Grotesk"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', 'Consolas', '"Liberation Mono"', 'Menlo', 'monospace'],
      },
      boxShadow: {
        floating: 'var(--shadow-floating)',
        resting: 'var(--shadow-resting)',
      },
      maxWidth: {
        wrap: '1240px',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    logs: false,
    darkTheme: 'primer-dark',
    themes: [
      {
        'primer-dark': {
          primary: '#8B5CF6', 'primary-content': '#ffffff',
          secondary: '#22D3EE', 'secondary-content': '#04111A',
          accent: '#B6F34A', 'accent-content': '#04111A',
          neutral: '#131B36', 'neutral-content': '#F2F5FF',
          'base-100': '#070A14', 'base-200': '#0E1428', 'base-300': '#131B36', 'base-content': '#F2F5FF',
          info: '#22D3EE', success: '#84CC16', warning: '#FBBF24', error: '#FB7185',
        },
      },
      {
        'primer-light': {
          primary: '#7C3AED', 'primary-content': '#ffffff',
          secondary: '#0891B2', 'secondary-content': '#ffffff',
          accent: '#65A30D', 'accent-content': '#ffffff',
          neutral: '#EEF0FF', 'neutral-content': '#0B1130',
          'base-100': '#F6F7FF', 'base-200': '#EEF0FF', 'base-300': '#E2E6FF', 'base-content': '#0B1130',
          info: '#0284C7', success: '#65A30D', warning: '#D97706', error: '#E11D48',
        },
      },
    ],
  },
}
