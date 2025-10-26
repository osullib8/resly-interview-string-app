import "./globals.css";

export const metadata = {
  title: "String App",
  description: "String processing app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
