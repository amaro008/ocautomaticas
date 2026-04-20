import './globals.css';

export const metadata = {
  title: 'Plato Express - OC Automation',
  description: 'Automatización de captura de órdenes de compra',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
