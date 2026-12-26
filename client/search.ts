import { disassemble } from 'es-hangul'

const keyword = disassemble((new URLSearchParams(location.search).get('q') ?? '').trim().toLowerCase())
if (keyword) {
  for (const row of document.querySelectorAll<HTMLElement>('[data-search]')) {
    row.hidden = !disassemble(row.dataset.search!).includes(keyword)
  }
}
