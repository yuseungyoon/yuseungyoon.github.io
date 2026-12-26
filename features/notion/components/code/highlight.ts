import { createHighlighter } from 'shiki'

const THEME = 'github-light'

const highlighter = await createHighlighter({
  themes: [THEME],
  langs: ['tsx', 'html', 'css', 'json', 'sql', 'bash', 'yaml'],
})

const alias: Record<string, string> = { javascript: 'tsx', typescript: 'tsx' }

export const highlight = (code: string, language: string) => {
  const lang = alias[language] ?? language
  return highlighter.codeToTokensBase(code, {
    theme: THEME,
    lang: highlighter.getLoadedLanguages().includes(lang) ? (lang as 'tsx') : 'text',
  })
}
