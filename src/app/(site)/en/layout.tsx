import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function EnglishSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header locale="en" />
      <main>{children}</main>
      <Footer locale="en" />
    </>
  );
}
