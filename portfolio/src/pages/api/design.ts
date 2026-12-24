import type { NextApiRequest, NextApiResponse } from 'next';
import { designItems } from '@/store/design.data';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    const { page = '1' } = req.query;
    const pageNum = parseInt(page as string);
    const itemsPerPage = 6;
    const startIndex = (pageNum - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    const paginatedItems = designItems.slice(startIndex, endIndex);
    const totalPages = Math.ceil(designItems.length / itemsPerPage);

    res.status(200).json({
      items: paginatedItems,
      previousPage: pageNum > 1 ? pageNum - 1 : null,
      nextPage: pageNum < totalPages ? pageNum + 1 : null,
      total: designItems.length,
      totalPages,
    });
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
