interface PostSearchFilterProps {
  onKeywordChange: (k: string) => void
}

export function PostSearchFilter({ onKeywordChange }: PostSearchFilterProps) {
  return (
    <div>
      <div>
        <input type="text" onChange={e => onKeywordChange(e.target.value)} />
      </div>
    </div>
  )
}
