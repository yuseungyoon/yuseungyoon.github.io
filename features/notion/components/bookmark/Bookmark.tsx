import type { NotionComponentProps } from 'features/notion/types'
import { getPlainText } from '../richText/getPlainText'

export function Bookmark({ block }: NotionComponentProps<'bookmark'>) {
  const editedUrl = (url: string) => {
    const edited = url.replace(/^(http?:\/\/)?(https?:\/\/)?(www\.)?/, '').replace(/\/$/, '')
    const idx = edited.indexOf('/')
    return idx === -1 ? edited : edited.slice(0, idx)
  }
  const fallbackTitle = getPlainText(block.bookmark.caption)

  const editedTitle = (title: string) => {
    return title.length > 80 ? `${title.slice(0, 80)}...` : title
  }
  const editedDescription = (desc: string) => `${desc.slice(0, 80)}...`

  return (
    <a
      className="my-6 block no-underline border-1 border-green-500 bg-transparent rounded-sm"
      href={block.bookmark.url}
      target="_blank"
      aria-label={`Bookmark: ${block.bookmarkInfo.title ?? fallbackTitle ?? 'No Title Available'}`}>
      <div className="p-3">
        <h4 className="text-base-content">
          <span>{editedTitle(block.bookmarkInfo.title ?? fallbackTitle ?? '')}</span>
        </h4>

        <p className="text-[0.9rem]">{editedUrl(block.bookmark.url)}</p>

        {block.bookmarkInfo.description && (
          <p className="text-[0.9rem] mt-2" aria-describedby="bookmark description">
            {editedDescription(block.bookmarkInfo.description)}
          </p>
        )}
      </div>
    </a>
  )
}
