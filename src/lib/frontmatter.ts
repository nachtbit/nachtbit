export interface Parsed {
  data: Record<string, string>
  content: string
}

/** Minimal `---` frontmatter parser (key: value lines only). */
export function parseFrontmatter(raw: string): Parsed {
  const text = raw.replace(/^﻿/, '').replace(/\r\n/g, '\n')
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(text)
  if (!match) return { data: {}, content: text }

  const data: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':')
    if (i < 1) continue
    const key = line.slice(0, i).trim()
    let value = line.slice(i + 1).trim()
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1)
    }
    data[key] = value
  }
  return { data, content: text.slice(match[0].length) }
}
