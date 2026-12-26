import { Document, type Assets } from '../Document'

export function NotFound({ assets }: { assets: Assets }) {
  return (
    <Document assets={assets}>
      <p>페이지를 찾을 수 없습니다.</p>
    </Document>
  )
}
