import { ImageResponse } from 'next/og';
import { SITE_NAME, SITE_ROLE } from '@/config/site';

export const alt = `${SITE_NAME}, ${SITE_ROLE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 72, background: '#0a0a0b', color: '#ededea' }}>
        <div style={{ fontSize: 28, letterSpacing: 8, color: '#d7ff5c', textTransform: 'uppercase' }}>{SITE_ROLE}</div>
        <div style={{ fontSize: 104, fontWeight: 800, lineHeight: 0.98, marginTop: 24 }}>Andrés Gómez Tagle Azcárraga</div>
        <div style={{ fontSize: 36, color: '#a3a3ab', marginTop: 24 }}>Ideas into tools people use every day.</div>
      </div>
    ),
    size,
  );
}
