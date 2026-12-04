import type { Metadata } from "next";
import { Tajawal, Amiri } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "الأدب العربي — منصة الدراسة التفاعلية",
  description:
    "منصة تعليمية تفاعلية لمادة الأدب العربي: مدرسة المهجر، ميخائيل نعيمة، مدرسة الشعر الحر، بدر شاكر السياب — دراسة واختبارات وبطاقات مراجعة.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.variable} ${amiri.variable} font-tajawal antialiased paper-texture min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
