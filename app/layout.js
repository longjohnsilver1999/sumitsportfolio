import "./globals.css";

export const metadata = {
  title: "Sumit K. | Finance & Data Analyst",
  description:
    "Portfolio of Sumit K., a finance and data analyst focused on clear reporting, financial insight and decision-ready dashboards.",
  openGraph: {
    title: "Sumit K. | Finance & Data Analyst",
    description:
      "Financial analysis, dashboards and data storytelling designed for better decisions.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
