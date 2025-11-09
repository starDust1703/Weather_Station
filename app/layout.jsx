import "./globals.css";

export const metadata = {
  title: "The Weather Station",
  description: "Get updated with weather at your area",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
