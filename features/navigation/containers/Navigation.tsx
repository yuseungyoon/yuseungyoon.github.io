export function Navigation() {
  return (
    <nav className="flex justify-between mt-2 mb-12">
      <a href="/" aria-label="글 리스트 페이지로 이동합니다" className="bg-green-500 color-white">
        DEV.SY
      </a>
      <a href="/feed.xml" aria-label="RSS 피드로 이동합니다">
        RSS
      </a>
    </nav>
  )
}
