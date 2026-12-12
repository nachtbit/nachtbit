// 1) GitHub Pages serves 404.html for unknown paths. Copying index.html there lets
//    the React router handle deep links like /posts/my-talk.
// 2) Generate sitemap.xml from the posts (drafts excluded).
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://suleymanov.tech'
copyFileSync('dist/index.html', 'dist/404.html')

const dir = 'src/content/posts'
const urls = [{ loc: `${SITE}/` }, { loc: `${SITE}/posts` }, { loc: `${SITE}/stack` }]
for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const head = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(`${dir}/${file}`, 'utf8'))?.[1] ?? ''
  if (/^draft:\s*true\s*$/m.test(head)) continue
  const date = /^date:\s*(\S+)/m.exec(head)?.[1]
  urls.push({ loc: `${SITE}/posts/${file.replace(/\.md$/, '')}`, lastmod: date })
}
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
  `\n</urlset>\n`
writeFileSync('dist/sitemap.xml', xml)
console.log(`postbuild: 404.html + sitemap.xml (${urls.length} urls)`)
