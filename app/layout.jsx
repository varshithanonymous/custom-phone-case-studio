export const metadata = {
  title: "Custom Phone Cases | Design Your Case",
  description:
    "Create stunning and personalized phone cases with our easy-to-use platform. Fully responsive, mobile-friendly, and SEO optimized.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}