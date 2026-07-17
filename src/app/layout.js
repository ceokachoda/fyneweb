import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Fynestudy - Beyond Academics | Competitive Exam Prep",
  description: "Empowering aspirants across Meghalaya and Northeast India to crack competitive exams like MCS, SSC, and NEET with structured coaching and expert guidance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ minHeight: "calc(100vh - 80px)", display: "flex", flexDirection: "column" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
