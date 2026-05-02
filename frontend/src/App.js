import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "@/components/site/Layout";
import Home from "@/pages/Home";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import ProjectsPage from "@/pages/ProjectsPage";
import GalleryPage from "@/pages/GalleryPage";
import ContactPage from "@/pages/ContactPage";
import CareerPage from "@/pages/CareerPage";
import MachineryRentalPage from "@/pages/MachineryRentalPage";
import RealEstatePage from "@/pages/RealEstatePage";
import BlogPage from "@/pages/BlogPage";
import QuotationPage from "@/pages/QuotationPage";
import PoliciesIndex from "@/pages/PoliciesIndex";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsConditions from "@/pages/TermsConditions";
import RefundPolicy from "@/pages/RefundPolicy";
import RentalPolicy from "@/pages/RentalPolicy";
import QuotationPolicy from "@/pages/QuotationPolicy";
import ServiceAgreement from "@/pages/ServiceAgreement";
import SafetyPolicy from "@/pages/SafetyPolicy";
import CareerPolicy from "@/pages/CareerPolicy";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <div className="App" data-testid="app-root">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/machinery-rental" element={<MachineryRentalPage />} />
            <Route path="/real-estate" element={<RealEstatePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/quotation" element={<QuotationPage />} />
            <Route path="/policies" element={<PoliciesIndex />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/rental-policy" element={<RentalPolicy />} />
            <Route path="/quotation-policy" element={<QuotationPolicy />} />
            <Route path="/service-agreement" element={<ServiceAgreement />} />
            <Route path="/safety-policy" element={<SafetyPolicy />} />
            <Route path="/career-policy" element={<CareerPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors closeButton />
    </div>
  );
}

export default App;
