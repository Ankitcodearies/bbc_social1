// import './globals.css';
// import type { Metadata } from 'next';
// import { Inter, Poppins, Sofia_Sans } from 'next/font/google';

// const inter = Inter({ subsets: ['latin'] });
// const poppins = Poppins({ 
//   subsets: ['latin'],
//   weight: ['300', '400', '500', '600', '700'],
//   variable: '--font-poppins'
// });
// const sofiaSans = Sofia_Sans({ 
//   subsets: ['latin'],
//   weight: ['400', '700'],
//   variable: '--font-sofia-sans'
// });

// export const metadata: Metadata = {
//   title: 'BBC Social Sissy - Connect.Share.Embrace',
//   description: 'A vibrant social platform for connection and self-expression',
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={`${inter.className} ${poppins.variable} ${sofiaSans.variable}`}>{children}</body>
//     </html>
//   );
// }


// import './globals.css';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BBC Social Sissy - Connect.Share.Embrace',
  description: 'A vibrant social platform for connection and self-expression',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter&family=Poppins:wght@300;400;500;600;700&family=Sofia+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
