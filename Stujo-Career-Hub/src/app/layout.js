import { Lora, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { AppProvider } from './context/AppContext';

const lora = Lora({ 
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Stujo | Bypass Canadian ATS & Find Student Openings',
  description: 'Scan your resume using Gemini AI to identify transferable skills, calculate your ATS score, and match with ATS-free jobs in Canada.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lora.variable} ${plusJakartaSans.variable}`}>
      <head>
        <Script 
          src="https://www.google.com/recaptcha/enterprise.js?render=6Lf9DCktAAAAACZNIU7xYDCIkiGDsK5KYWgT76eq" 
          strategy="beforeInteractive" 
        />
      </head>
      <body className="antialiased">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

