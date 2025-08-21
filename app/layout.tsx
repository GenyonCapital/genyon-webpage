import '../styles/globals.css';
import React from 'react';

export const metadata = {
  title: 'GENYON — GLP-1 Natural',
  description: 'Sistema biológico inteligente: ativa naturalmente os mecanismos GLP-1 para emagrecimento eficaz.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
