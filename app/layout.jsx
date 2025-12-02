import ClientNavbar from './components/ClientNavbar';

export default function RootLayout({ children }) {
  // Keep this layout a Server Component. Client-only logic (auth, navigation)
  // is handled in the `ClientNavbar` component.
  return (
    <html>
      <body suppressHydrationWarning>
        <ClientNavbar />
        <div style={{ marginTop: 16 }}>{children}</div>
      </body>
    </html>
  );
}
