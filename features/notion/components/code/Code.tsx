import type { NotionComponentProps } from 'features/notion/types'
import { getCodeLang } from './getCodeLang'
import { getPlainText } from '../richText/getPlainText'
import { CopyBtn } from './CopyBtn'

export function Code({ block }: NotionComponentProps<'code'>) {
  const codeLang = getCodeLang(block.code.language)
  const codeText = getPlainText(block.code.rich_text)

  return (
    <div>
      <div>
        <span>{codeLang}</span> <CopyBtn codeText={codeText} />
      </div>
      <pre>{codeText}</pre>
    </div>
  )
}
