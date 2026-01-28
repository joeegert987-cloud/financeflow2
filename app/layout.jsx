import "../styles/style.css";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "FinanceFlow",
  description: "Track your money with friendly luxury",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
