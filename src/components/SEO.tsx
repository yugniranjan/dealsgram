import { Helmet } from 'react-helmet-async';
import siteData from '@/data/siteData.json';

const SEO = ({ 
  title, 
  description, 
  keywords = [], 
  image = '/og-image.png',
  url = '',
  type = 'website',
  article = null 
}) => {
  const siteUrl = 'https://dealsgram.com'; // Update with your domain
  const fullUrl = `${siteUrl}${url}`;
  const fullTitle = title ? `${title} | ${siteData.site.name}` : siteData.seo.home.title;
  const fullDescription = description || siteData.seo.home.description;
  const fullKeywords = keywords.length > 0 ? keywords : siteData.seo.home.keywords;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": type === 'article' ? 'Article' : 'WebSite',
    "name": siteData.site.name,
    "url": siteUrl,
    "description": fullDescription,
    ...(type === 'article' && article ? {
      "headline": title,
      "author": {
        "@type": "Person",
        "name": article.author
      },
      "datePublished": article.publishedAt,
      "image": image
    } : {})
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords.join(', ')} />
      <meta name="author" content={siteData.site.name} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:site_name" content={siteData.site.name} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
