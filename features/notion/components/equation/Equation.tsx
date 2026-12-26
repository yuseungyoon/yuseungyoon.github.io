/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: render katex */
import katex from 'katex'
import type { NotionComponentProps } from 'features/notion/types'

export function Equation({ block }: NotionComponentProps<'equation'>) {
  const html = katex.renderToString(block.equation.expression, {
    throwOnError: false,
    displayMode: true,
    output: 'mathml',
  })
  return <div className="my-6 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />
}
