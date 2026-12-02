// OG-картинка 1200×630 собирается при сборке из фото первого экрана.
import type { APIRoute } from 'astro';
import sharp from 'sharp';

export const GET: APIRoute = async () => {
  const jpg = await sharp('public/about/espresso.webp').resize(1200, 630, { position: 'left' }).jpeg({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
