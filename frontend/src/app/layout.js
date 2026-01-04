import './globals.css';

export const metadata = {
  title: 'Dokploy Demo App',
  description: 'Next.js + Node.js + MySQL Demo',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">{children}</body>
    </html>
  );
}
