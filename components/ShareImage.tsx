import { ImageResponse } from 'next/og';

export const shareImageSize = { width: 1200, height: 630 };

// Shared layout for the Open Graph images (WhatsApp, Google, social previews).
export function renderShareImage({ eyebrow, headline, footer }: { eyebrow: string; headline: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0A0A0A',
          color: '#F5F0EE',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              border: '2px solid #2A2A2A',
              background: '#111111',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#E8B4B8',
              fontSize: 40,
            }}
          >
            T
          </div>
          <div style={{ fontSize: 34, letterSpacing: 1 }}>TommyHQ</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: 'uppercase', color: '#E8B4B8', marginBottom: 24 }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.1, fontStyle: 'italic', maxWidth: 980 }}>{headline}</div>
        </div>

        <div style={{ fontSize: 26, color: '#8A8A8A' }}>{footer}</div>
      </div>
    ),
    shareImageSize
  );
}
