import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://gsplywood.com.np";
    const routes = [
        "",
        "/about",
        "/products",
        "/manufacturing",
        "/gallery",
        "/quality",
        "/projects-clients",
        "/contact",
        "/get-quote",
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.8,
    }));
}
