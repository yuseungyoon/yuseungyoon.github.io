import { useEffect, useRef, useState } from 'react'

export function CopyBtn({ codeText }: { codeText: string }) {
  const [isCopied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(codeText)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <button type="button" onClick={copy}>
      {isCopied ? '(복사됨)' : '(복사)'}
    </button>
  )
}
