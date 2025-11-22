import '../styles/globals.css';


export const metadata = {
  title: 'URL Shortener',
  description: 'Simple URL shortener with Prisma',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
