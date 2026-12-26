import { globalStyle } from '@vanilla-extract/css'
import { fontFamily } from './font.css'

globalStyle('*', {
  margin: 0,
  padding: 0,
})

globalStyle('body', {
  maxWidth: '100vw',
  overflowX: 'hidden',
  fontFamily: fontFamily.sans,
  fontSize: '1rem',
  lineHeight: 1.65,
  WebkitTextSizeAdjust: '100%',
})

globalStyle('main', {
  margin: '0 auto',
  overflowWrap: 'break-word',
  maxWidth: '40rem',
})

globalStyle('h1, h2, h3, h4, h5, h6, strong, th', {
  fontSize: '1rem',
  fontWeight: 600,
})

globalStyle('a', {
  color: '#666',
  textDecoration: 'underline',
  textUnderlineOffset: '0.2rem',
})

globalStyle('code, pre', {
  fontFamily: fontFamily.mono,
  fontSize: '0.85rem',
})

globalStyle('pre, .table', {
  overflowX: 'auto',
})

globalStyle('ul, ol', {
  listStylePosition: 'inside',
})

globalStyle('main > ul', {
  listStyleType: 'none',
})

globalStyle('ol ol', {
  listStyleType: 'lower-alpha',
})

globalStyle('ol ol ol', {
  listStyleType: 'lower-roman',
})

globalStyle('table', {
  borderSpacing: '1ch 0',
})

globalStyle('th', {
  textAlign: 'left',
})

globalStyle('hr', {
  border: 0,
})

globalStyle('button', {
  font: 'inherit',
  color: 'inherit',
  textAlign: 'inherit',
  background: 'none',
  border: 0,
})

globalStyle('img', {
  maxWidth: '100%',
})

globalStyle('iframe', {
  width: '100%',
  aspectRatio: '16 / 9',
  border: 0,
})

globalStyle('dialog', {
  width: '100%',
  maxWidth: 'none',
  height: '100%',
  maxHeight: 'none',
  border: 0,
})

globalStyle('figure', {
  marginBlock: '1rem',
})

globalStyle('figcaption', {
  fontSize: '0.9rem',
  color: '#666',
})
