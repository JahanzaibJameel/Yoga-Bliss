import React from 'react';

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Yoga Bliss",
    "url": "https://yogabliss.com",
    "logo": "https://yogabliss.com/favicon.ico",
    "description": "Transform your mind, body & soul with AI-powered yoga coaching, VR sessions, and world-class instructors.",
    "sameAs": [
      "https://twitter.com/yogabliss",
      "https://instagram.com/yogabliss",
      "https://facebook.com/yogabliss"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Yoga Bliss",
    "url": "https://yogabliss.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://yogabliss.com/classes?search={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
