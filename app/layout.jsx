import "./globals.css";

export const metadata = {
  title: "Party Practice — social skills sim",
  description: "Practice meeting someone new at a party, with a live coach.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
