// utils/host.js
export const replaceLocalhost = (link = '') => {
  if (!link) return '';
  // if the link is absolute and already uses the public domain, leave it
  if (link.startsWith('http') && !link.includes('localhost')) return link;

  // replace localhost:3000 with the public origin you want
  const PUBLIC_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://myrealdomain.com';
  return link.replace(/^https?:\/\/localhost:3000/i, PUBLIC_ORIGIN);
};