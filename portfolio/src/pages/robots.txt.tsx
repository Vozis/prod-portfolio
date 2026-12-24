import { GetServerSideProps } from 'next';
import { siteUrl } from '@/config/site-url';
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.write(`User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
  res.end();
  return { props: {} };
};
export default function Robots() { return null; }
