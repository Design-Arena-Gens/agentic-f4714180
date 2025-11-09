export const metadata = {
  title: 'Kosovar Child Playing Football',
  description: 'Animated scene of a Kosovar child playing football',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, overflow: 'hidden' }}>{children}</body>
    </html>
  )
}
