import { FOUNDRY_PROJECTS } from '@/lib/foundryProjects';

const BASE_URL = 'https://davesdelightful.dev';

export default function sitemap() {
    const staticRoutes = [
        '',
        '/about',
        '/foundry',
        '/portfolio',
        '/services',
        '/privacy',
    ].map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date('2026-12-29'),
    }));

    const dynamicFoundryRoutes = FOUNDRY_PROJECTS.map((project) => ({
        url: `${BASE_URL}/foundry/${project.slug}`,
        lastModified: new Date('2026-12-29'),
    }));

    return [...staticRoutes, ...dynamicFoundryRoutes];
}