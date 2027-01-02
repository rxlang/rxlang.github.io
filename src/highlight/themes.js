// 官网代码块双主题：配色沿用站点原有冷色系，scope 对齐 x-lang-syntax 的 TextMate 规则。
// 使用 Shiki 双主题模式（defaultColor: false），由 main.css 按 data-color-mode 切换 CSS 变量。
const dark = {
  name: 'rxlang-dark',
  type: 'dark',
  colors: {
    'editor.background': '#070A10',
    'editor.foreground': '#DDE6EF',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#64748B', fontStyle: 'italic' } },
    { scope: ['variable', 'meta.brace', 'punctuation.separator'], settings: { foreground: '#DDE6EF' } },
    { scope: ['keyword', 'storage', 'keyword.operator', 'keyword.control', 'storage.type', 'storage.modifier'], settings: { foreground: '#7DD3FC' } },
    { scope: ['support.function', 'entity.name.function', 'support.class', 'entity.name.type', 'support.type', 'support.module', 'support.variable.magic'], settings: { foreground: '#67E8F9' } },
    { scope: ['string', 'constant.character.escape', 'punctuation.definition.string'], settings: { foreground: '#B6F34A' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.other'], settings: { foreground: '#FB923C' } },
    { scope: ['meta.embedded.expression', 'meta.annotation', 'meta.decorator', 'entity.name.function.decorator', 'punctuation.definition.decorator'], settings: { foreground: '#C4B5FD' } },
    { scope: ['entity.other.attribute-name.template'], settings: { foreground: '#F472B6' } },
  ],
}

const light = {
  name: 'rxlang-light',
  type: 'light',
  colors: {
    'editor.background': '#F6F8FA',
    'editor.foreground': '#1F2328',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6E7781', fontStyle: 'italic' } },
    { scope: ['variable', 'meta.brace', 'punctuation.separator'], settings: { foreground: '#1F2328' } },
    { scope: ['keyword', 'storage', 'keyword.operator', 'keyword.control', 'storage.type', 'storage.modifier'], settings: { foreground: '#0550AE' } },
    { scope: ['support.function', 'entity.name.function', 'support.class', 'entity.name.type', 'support.type', 'support.module', 'support.variable.magic'], settings: { foreground: '#8250DF' } },
    { scope: ['string', 'constant.character.escape', 'punctuation.definition.string'], settings: { foreground: '#0A3069' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.other'], settings: { foreground: '#953800' } },
    { scope: ['meta.embedded.expression', 'meta.annotation', 'meta.decorator', 'entity.name.function.decorator', 'punctuation.definition.decorator'], settings: { foreground: '#6639BA' } },
    { scope: ['entity.other.attribute-name.template'], settings: { foreground: '#BF3989' } },
  ],
}

export const themes = [dark, light]
export const THEME_NAMES = { light: 'rxlang-light', dark: 'rxlang-dark' }
