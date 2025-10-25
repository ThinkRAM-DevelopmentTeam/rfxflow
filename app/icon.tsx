import { ImageResponse } from 'next/og'
 
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          borderRadius: '6px',
          padding: '4px',
          gap: '2px',
        }}
      >
        <div
          style={{
            width: '24px',
            height: '8px',
            background: '#2563eb',
            borderRadius: '2px',
          }}
        />
        <div
          style={{
            width: '18px',
            height: '8px',
            background: '#60a5fa',
            borderRadius: '2px',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
