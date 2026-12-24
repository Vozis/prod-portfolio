import { GetServerSideProps } from 'next';
import { projectsData } from '@/store/projects.data';
import { localizedUrl } from '@/config/site-url';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const paths = ['/', '/projects', '/design', '/ai', '/about', '/contacts', ...projectsData.map(project => `/projects/${project.slug}`)];
  const urls = paths.flatMap(path => ['ru', 'en'].map(locale => `<url><loc>${localizedUrl(path, locale).replace(/&/g, '&amp;')}</loc></url>`));
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.write(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
  res.end();
  return { props: {} };
};
export default function Sitemap() { return null; }
