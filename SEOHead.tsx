import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  structuredData?: object
}

export default function SEOHead({
  title = "Hyperion Technology Solutions - Advanced Digital Engineering",
  description = "Advanced digital engineering for ambitious brands. We design and build reliable, scalable products across AI, web, mobile, and cloud technologies.",
  keywords = "digital engineering, AI solutions, web development, mobile apps, cloud services, technology consulting, software development",
  image = "/og-image.jpg",
  url,
  type = 'website',
  structuredData
}: SEOHeadProps) {
  const location = useLocation()
  const currentUrl = url || `https://htssoftech.com${location.pathname}`

  // Default structured data for the organization
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Hyperion Technology Solutions",
    "url": "https://htssoftech.com",
    "logo": "https://htssoftech.com/logo.png",
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Sri Sai Homes, Shanthi Nikethan Colony, Pallikaranai",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600100",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-88838-72262",
      "email": "hts.hyperiontechnologysolutions@gmail.com",
      "contactType": "customer service"
    },
    "sameAs": [
      "https://linkedin.com/company/hyperion-technology-solutions",
      "https://twitter.com/hyperiontechsol",
      "https://github.com/hyperion-tech-solutions"
    ],
    "foundingDate": "2023",
    "numberOfEmployees": "10-50",
    "areaServed": "IN",
    "serviceArea": {
      "@type": "Country",
      "name": "India"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Digital Engineering Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "AI & Machine Learning",
            "description": "Advanced AI solutions and machine learning implementations"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Web Development",
            "description": "Modern web applications with cutting-edge technologies"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Mobile Development",
            "description": "Native and cross-platform mobile applications"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Cloud Solutions",
            "description": "Scalable cloud infrastructure and DevOps services"
          }
        }
      ]
    }
  }

  const finalStructuredData = structuredData || defaultStructuredData

  useEffect(() => {
    // Update document title
    document.title = title

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name'
      let meta = document.querySelector(`meta[${attribute}="${name}"]`)

      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, name)
        document.head.appendChild(meta)
      }

      meta.setAttribute('content', content)
    }

    // Basic meta tags
    updateMetaTag('description', description)
    updateMetaTag('keywords', keywords)
    updateMetaTag('author', 'Hyperion Technology Solutions')
    updateMetaTag('robots', 'index, follow')
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0')

    // Open Graph tags
    updateMetaTag('og:title', title, true)
    updateMetaTag('og:description', description, true)
    updateMetaTag('og:image', image, true)
    updateMetaTag('og:url', currentUrl, true)
    updateMetaTag('og:type', type, true)
    updateMetaTag('og:site_name', 'Hyperion Technology Solutions', true)

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image')
    updateMetaTag('twitter:title', title)
    updateMetaTag('twitter:description', description)
    updateMetaTag('twitter:image', image)

    // Additional SEO tags
    updateMetaTag('theme-color', '#2563eb')
    updateMetaTag('msapplication-TileColor', '#2563eb')
    updateMetaTag('application-name', 'Hyperion Technology Solutions')

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', currentUrl)

    // Structured data
    let script = document.querySelector('script[type="application/ld+json"]')
    if (!script) {
      script = document.createElement('script')
      script.setAttribute('type', 'application/ld+json')
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(finalStructuredData)

    // Cleanup function
    return () => {
      // Remove structured data script on unmount
      if (script && script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [title, description, keywords, image, currentUrl, type, finalStructuredData])

  return null // This component doesn't render anything
}
