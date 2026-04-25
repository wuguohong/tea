import { defineConfig, presetUno, presetWebFonts } from 'unocss'

// 字体完整回退栈（用 !important 覆盖 presetWebFonts 单字体名，确保 Google Fonts 加载失败时依然有 fallback）
const fontFaces = `
.font-display{font-family:'Ma Shan Zheng','KaiTi','STKaiti',serif !important;}
.font-serif{font-family:'Noto Serif SC','STSong','SimSun',serif !important;}
.font-sans{font-family:'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif !important;}
`

export default defineConfig({
  // Build 模式下扫描器不识别 variant 类（如 hover:bg-tea-green-dark）
  safelist: [
    'hover:bg-tea-green-dark',
    'hover:text-tea-green-dark',
    'hover:text-tea-gold-light',
  ],
  presets: [
    presetUno(),
    presetWebFonts({
      provider: 'google',
      fonts: {
        display: { name: 'Ma Shan Zheng', weights: ['400'] },
        serif: { name: 'Noto Serif SC', weights: ['400', '700'] },
        sans: { name: 'Noto Sans SC', weights: ['300', '400', '700'] },
      },
    }),
  ],
  shortcuts: {
    'section-title': 'text-3xl md:text-5xl font-display tracking-wider text-tea-ink text-center',
    'section-container': 'max-w-6xl mx-auto px-6 md:px-10',
  },
  preflights: [
    {
      getCSS: () => fontFaces,
    },
  ],
  theme: {
    // 颜色必须是扁平结构，UnoCSS 无法解析嵌套复合名（如 tea > green-dark → text-tea-green-dark）
    colors: {
      'tea-green': '#5B7B5E',
      'tea-green-light': '#7A9E7D',
      'tea-green-dark': '#3D5A3E',
      'tea-gold': '#D4A76A',
      'tea-gold-light': '#E8C88A',
      'tea-brown': '#8B6F47',
      'tea-brown-light': '#A08060',
      'tea-cream': '#F5F0E8',
      'tea-paper': '#F8F4EC',
      'tea-ink': '#2C2C2C',
      'tea-ink-light': '#666',
    },
  },
})
