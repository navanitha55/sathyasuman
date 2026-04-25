import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import GlobalEnquiryPopup from "@/components/GlobalEnquiryPopup";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen">
      <GlobalEnquiryPopup />
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsApp />
      <StickyCTA />
    </div>
  );
};

export default Layout;
