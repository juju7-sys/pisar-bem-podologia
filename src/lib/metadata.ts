export const pageHead = (title: string, description: string) => ({ meta: [
  { title: `${title} | Pisar Bem Podologia` }, { name: 'description', content: description },
  { property: 'og:title', content: `${title} | Pisar Bem Podologia` },
  { property: 'og:description', content: description }, { property: 'og:type', content: 'website' },
  { name: 'twitter:card', content: 'summary_large_image' },
] });
