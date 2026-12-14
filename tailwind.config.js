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
        // GitHub Primer functional token（CSS 变量由 styles/main.css 按主题定义）
        canvas: 'var(--bgColor-default)',
        surface: 'var(--bgColor-muted)',
        inset: 'var(--bgColor-inset)',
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
        line: 'var(--borderColor-default)',
        'line-muted': 'var(--borderColor-muted)',
        'on-em': 'var(--fgColor-onEmphasis)',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'Roboto', 'sans-serif'],
        mono: ['"SF Mono"', 'Consolas', '"Liberation Mono"', 'Menlo', 'monospace'],
      },
      boxShadow: {
        floating: 'var(--shadow-floating)',
        resting: 'var(--shadow-resting)',
      },
      maxWidth: {
        wrap: '1120px',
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
          primary: '#4493F8',
          'primary-content': '#ffffff',
          secondary: '#AB7DF8',
          'secondary-content': '#ffffff',
          accent: '#3fb950',
          'accent-content': '#ffffff',
          neutral: '#212830',
          'neutral-content': '#F0F6FC',
          'base-100': '#0D1117',
          'base-200': '#151B23',
          'base-300': '#212830',
          'base-content': '#F0F6FC',
          info: '#4493F8',
          success: '#238636',
          warning: '#d29922',
          error: '#F85149',
        },
      },
      {
        'primer-light': {
          primary: '#0969da',
          'primary-content': '#ffffff',
          secondary: '#8250df',
          'secondary-content': '#ffffff',
          accent: '#1a7f37',
          'accent-content': '#ffffff',
          neutral: '#d1d9e0',
          'neutral-content': '#1f2328',
          'base-100': '#ffffff',
          'base-200': '#F6F8FA',
          'base-300': '#d1d9e0',
          'base-content': '#1f2328',
          info: '#0969da',
          success: '#1f883d',
          warning: '#9a6700',
          error: '#CF222E',
        },
      },
    ],
  },
}
