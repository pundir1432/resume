import './globals.css';
import Providers from '@/components/Providers';
import CustomCursor from '@/components/ui/CustomCursor';

export const metadata = {
  title: 'Pankaj Singh — React.js / Next.js Developer',
  description:
    'Portfolio of Pankaj Singh, Web Developer at Rowthtech specializing in React.js, Next.js, Redux, Socket.io WebSockets, and payment integrations.',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050706] text-zinc-100 antialiased selection:bg-lime-400/25">
        <Providers>
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
