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
          primary: '#22D3EE', 'primary-content': '#04100C',
          secondary: '#B6F34A', 'secondary-content': '#04100C',
          accent: '#FB923C', 'accent-content': '#05070B',
          neutral: '#101620', 'neutral-content': '#EAF0F6',
          'base-100': '#05070B', 'base-200': '#0A0E15', 'base-300': '#101620', 'base-content': '#EAF0F6',
          info: '#22D3EE', success: '#84CC16', warning: '#FBBF24', error: '#FB7185',
        },
      },
      {
        'primer-light': {
          primary: '#0891B2', 'primary-content': '#ffffff',
          secondary: '#4D7C0F', 'secondary-content': '#ffffff',
          accent: '#C2410C', 'accent-content': '#ffffff',
          neutral: '#EDF1F5', 'neutral-content': '#0F172A',
          'base-100': '#F6F8FA', 'base-200': '#EDF1F5', 'base-300': '#E9EEF3', 'base-content': '#0F172A',
          info: '#0284C7', success: '#4D7C0F', warning: '#B45309', error: '#E11D48',
        },
      },
    ],
  },
}
