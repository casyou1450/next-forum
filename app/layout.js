import "./globals.css";
export default async function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container max-w-[400px] m-auto my-4">{children}</div>
      </body>
    </html>
  );
}
