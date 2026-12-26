import meta from 'assets/meta'

export const renderManifest = () =>
  JSON.stringify({
    name: meta.title,
    short_name: meta.title,
    description: meta.description,
    start_url: '/',
    display: 'standalone',
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/x-icon' }],
  })
