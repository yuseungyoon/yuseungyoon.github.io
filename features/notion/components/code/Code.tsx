import { Fragment } from 'react'
import type { NotionComponentProps } from 'features/notion/types'
import { getCodeLang } from './getCodeLang'
import { highlight } from './highlight'
import { getPlainText } from '../richText/getPlainText'

export function Code({ block }: NotionComponentProps<'code'>) {
  const codeLang = getCodeLang(block.code.language)
  const codeText = getPlainText(block.code.rich_text)

  return (
    <div className="my-6" data-code>
      <div className="flex items-center font-mono justify-between text-[0.9rem] text-base-content/50">
        <span>{codeLang}</span>
        <button type="button" className="group cursor-pointer p-1" data-copy aria-label="코드 복사">
          <CopyIcon />
          <CheckIcon />
        </button>
      </div>
      <pre className="rounded-sm overflow-x-auto bg-base-200 p-4 text-[0.9rem]">
        {highlight(codeText, block.code.language).map((line, lineIdx) => (
          <Fragment key={lineIdx}>
            {lineIdx > 0 && '\n'}
            {line.map(token => (
              <span key={token.offset} style={{ color: token.color }}>
                {token.content}
              </span>
            ))}
          </Fragment>
        ))}
      </pre>
    </div>
  )
}

//radix-icons: copy
function CopyIcon() {
  return (
    <svg className="group-data-copied:hidden" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <path
        d="M10 4.00003V2.50003C10 2.22389 9.77614 2.00003 9.5 2.00003H2.5C2.22386 2.00003 2 2.22389 2 2.50003V9.50003C2 9.77617 2.22386 10 2.5 10H4V5.50003C4 4.6716 4.67157 4.00003 5.5 4.00003H10ZM5.5 5.00003C5.22386 5.00003 5 5.22389 5 5.50003V12.5C5.00002 12.7762 5.22387 13 5.5 13H12.5C12.7761 13 13 12.7762 13 12.5V5.50003C13 5.22389 12.7761 5.00003 12.5 5.00003H5.5ZM12.5 4.00003C13.3284 4.00003 14 4.6716 14 5.50003V12.5C14 13.3284 13.3284 14 12.5 14H5.5C4.67159 14 4.00002 13.3284 4 12.5V11H2.5C1.67157 11 1 10.3285 1 9.50003V2.50003C1 1.6716 1.67157 1.00003 2.5 1.00003H9.5C10.3284 1.00003 11 1.6716 11 2.50003V4.00003H12.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

//radix-icons: check
function CheckIcon() {
  return (
    <svg className="hidden group-data-copied:block" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <path
        d="M10.6015 3.90815C10.7903 3.61941 11.1779 3.53792 11.4667 3.72651C11.7555 3.91533 11.837 4.30288 11.6484 4.59175L7.39837 11.0917C7.29822 11.2449 7.13558 11.3469 6.95404 11.3701C6.77251 11.3932 6.58945 11.3359 6.45404 11.2128L3.70404 8.71284L3.62005 8.61811C3.44857 8.38342 3.4589 8.05252 3.66205 7.82905C3.86511 7.60576 4.19344 7.56371 4.4433 7.71186L4.54584 7.78706L6.75287 9.79292L10.6015 3.90815Z"
        fill="currentColor"
      />
    </svg>
  )
}
