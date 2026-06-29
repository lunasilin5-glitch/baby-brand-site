import "./globals.css";

export const metadata = {
  title: "Baby Brand",
  description: "Premium Baby Products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body className="bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}