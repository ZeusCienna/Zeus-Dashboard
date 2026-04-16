export const metadata = {
  title: 'Zeus Dashboard',
  description: 'Control center for Zeus AI assistant',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0a0a0f', color: '#fff' }}>
        {children}
      </body>
    </html>
  )
}
