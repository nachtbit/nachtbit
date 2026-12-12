import { describe, expect, it } from 'vitest'
import { parseFrontmatter } from './frontmatter'

describe('parseFrontmatter', () => {
  it('parses keys, strips quotes and returns the body', () => {
    const { data, content } = parseFrontmatter(
      '---\ntitle: "Hi: there"\ndate: 2026-12-12\n---\n\nBody text',
    )
    expect(data.title).toBe('Hi: there')
    expect(data.date).toBe('2026-12-12')
    expect(content.trim()).toBe('Body text')
  })

  it('handles CRLF and files without frontmatter', () => {
    expect(parseFrontmatter('---\r\ntitle: A\r\n---\r\nB').data.title).toBe('A')
    expect(parseFrontmatter('Just text')).toEqual({ data: {}, content: 'Just text' })
  })
})
