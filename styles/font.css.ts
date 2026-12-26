import { globalFontFace } from '@vanilla-extract/css'

globalFontFace('Pretendard', [
  {
    src: 'url("/fonts/Pretendard-Regular.subset.woff2") format("woff2")',
    fontWeight: 400,
    fontDisplay: 'swap',
  },
  {
    src: 'url("/fonts/Pretendard-SemiBold.subset.woff2") format("woff2")',
    fontWeight: 600,
    fontDisplay: 'swap',
  },
])

globalFontFace('Google Sans Code', [
  {
    src: 'url("/fonts/google-sans-code-latin-400-normal.woff2") format("woff2")',
    fontWeight: 400,
    fontDisplay: 'swap',
    unicodeRange:
      'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  },
  {
    src: 'url("/fonts/google-sans-code-symbols2-400-normal.woff2") format("woff2")',
    fontWeight: 400,
    fontDisplay: 'swap',
    unicodeRange: 'U+2500-259F',
  },
])

export const fontFamily = {
  sans: 'Pretendard, sans-serif',
  mono: '"Google Sans Code", Pretendard, monospace',
}
