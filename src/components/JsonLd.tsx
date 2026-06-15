export default function JsonLd() {
    const organizationData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "GS Plywood Industries Pvt. Ltd.",
        "url": "https://gsplywood.com.np",
        "logo": "https://gsplywood.com.np/logo.png",
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": "+977-980-4321931",
                "contactType": "sales",
                "areaServed": "NP",
                "availableLanguage": ["English", "Nepali"]
            }
        ],
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Gadhi Rural Municipality-2, Aurabani",
            "addressLocality": "Sunsari",
            "addressRegion": "Province 1",
            "postalCode": "56708",
            "addressCountry": "NP"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
    );
}
