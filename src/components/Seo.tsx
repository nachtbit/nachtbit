import { SITE_URL, profile } from '../data/profile'

interface Props {
  title?: string
  description?: string
  path: string
}

/** React 19 hoists <title>/<meta>/<link> rendered anywhere into <head>. */
export default function Seo({ title, description, path }: Props) {
  const fullTitle = title ? `${title} — ${profile.name}` : `${profile.name} — ${profile.role}`
  const url = `${SITE_URL}${path}`
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
    </>
  )
}
