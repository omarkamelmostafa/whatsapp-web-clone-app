import "./globals.css";
import StoreProvider from "../store/provider";

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
