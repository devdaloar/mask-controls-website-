import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/private/',
        '/wp-admin/',
        '/wp-content/',
        '/wp-includes/',
        '/cdn-cgi/',
        '/_api/',
        '*.woff2',
        '*.woff',
        '*.ttf',
        '*/feed/',
        '*/feed'
      ]
    },
    sitemap: 'https://maskcontrols.com/sitemap.xml'
  };
}
