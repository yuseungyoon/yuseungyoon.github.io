import type { NotionComponentProps } from 'features/notion/types'
import { getPlainText } from '../richText/getPlainText'
import { getImgUrl } from './getImgUrl'

export function NotionImg({ block }: NotionComponentProps<'image'>) {
  const imgUrl = getImgUrl(block)
  const caption = getPlainText(block.image.caption)

  if (!imgUrl) return null

  return (
    <>
      <button type="button" className="my-6 block text-left" data-zoom aria-label={caption || '이미지 확대'}>
        <figure>
          <img src={imgUrl} alt={caption} className="rounded-sm" loading="lazy" />
          {caption && <figcaption className="text-[0.9rem] text-base-content/70">{caption}</figcaption>}
        </figure>
      </button>
      <dialog className="size-full max-h-none max-w-none p-4" aria-label={caption || '확대 이미지'}>
        <button type="button" className="text-left outline-none" aria-label="확대 이미지 닫기">
          <figure className="my-2">
            <img src={imgUrl} alt={caption} className="rounded-sm" loading="lazy" />
            {caption && <figcaption className="text-[0.9rem] text-base-content/70">{caption}</figcaption>}
          </figure>
        </button>
      </dialog>
    </>
  )
}
