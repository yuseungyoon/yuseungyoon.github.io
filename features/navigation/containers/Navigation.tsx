import { Link } from '@tanstack/react-router'

export function Navigation() {
  return (
    <nav>
      <Link to="/" aria-label="글 리스트 페이지로 이동합니다">
        SY
      </Link>{' '}
      <a href="https://github.com/aassaapp" target="_blank" rel="noreferrer">
        GitHub
      </a>{' '}
      <a href="/feed.xml" aria-label="RSS 피드로 이동합니다">
        RSS
      </a>
    </nav>
  )
}
