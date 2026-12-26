import { createContext, type ReactNode, useContext } from 'react'

export const PathContext = createContext('/')

export function RTLink({ href, children }: { href: string; children: ReactNode }) {
  const path = useContext(PathContext)
  return (
    <a href={href} target={href.includes(path) ? '_self' : '_blank'} rel="noreferrer">
      {children}
    </a>
  )
}
