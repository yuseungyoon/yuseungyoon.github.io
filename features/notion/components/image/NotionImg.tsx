import type { NotionComponentProps } from 'features/notion/types'
import { useRef } from 'react'
import { getPlainText } from '../richText/getPlainText'
import { getImgUrl } from './getImgUrl'

export function NotionImg({ block }: NotionComponentProps<'image'>) {
  const imgUrl = getImgUrl(block)
  const caption = getPlainText(block.image.caption)
  const dialog = useRef<HTMLDialogElement>(null)

  if (!imgUrl) return null

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label={caption || '이미지 확대'}>
        <figure>
          <img src={imgUrl} alt={caption} loading="lazy" />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </button>
      <dialog ref={dialog} aria-label={caption || '확대 이미지'}>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="확대 이미지 닫기">
          <figure>
            <img src={imgUrl} alt={caption} loading="lazy" />
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        </button>
      </dialog>
    </>
  )
}
