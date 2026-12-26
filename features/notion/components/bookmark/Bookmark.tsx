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
    return title.length > 30 ? `${title.slice(0, 40)}...` : title
  }
  const editedDescription = (desc: string) => `${desc.slice(0, 80)}...`

  return (
    <a href={block.bookmark.url} target="_blank" aria-label={`Bookmark: ${block.bookmarkInfo.title ?? fallbackTitle ?? 'No Title Available'}`}>
      <div>
        <h4>
          <span>{editedTitle(block.bookmarkInfo.title ?? fallbackTitle ?? '')}</span>
        </h4>

        <p>{editedUrl(block.bookmark.url)}</p>

        {block.bookmarkInfo.description && <p aria-describedby="bookmark description">{editedDescription(block.bookmarkInfo.description)}</p>}
      </div>
    </a>
  )
}
