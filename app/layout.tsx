import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import HydrationWrapper from '@/components/shared/HydrationWrapper';
import { TooltipProvider } from '@/components/ui/tooltip';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-heading' });

export const metadata: Metadata = {
  title: 'HOSAPP - Hospital Management System',
  description: 'Complete static hospital management system',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${fraunces.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <HydrationWrapper>
            <TooltipProvider>{children}</TooltipProvider>
          </HydrationWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
