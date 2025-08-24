import React from 'react'

export function Card({ title, color, children }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: 16,
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      padding: 16
    }}>
      <h2 style={{ color, marginBottom: 10 }}>{title}</h2>
      {children}
    </div>
  )
}

export function CardContent({ children }) {
  return <div style={{ marginBottom: 10 }}>{children}</div>
}
