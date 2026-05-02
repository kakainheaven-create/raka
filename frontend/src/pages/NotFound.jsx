import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div data-testid="not-found-page" className="min-h-screen pt-32 pb-20 bg-[#0A2540] text-white flex items-center">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <div className="font-display font-black text-[120px] md:text-[200px] leading-none text-[#FF6B1A]">
          404
        </div>
        <h1 className="mt-4 font-display font-bold text-3xl md:text-5xl">Page Not Found</h1>
        <p className="mt-4 text-white/60 max-w-md mx-auto leading-relaxed">
          The page you're looking for has been moved, removed, or never existed.
          Let's get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link to="/">
            <Button data-testid="nf-home-btn" className="rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-12 px-6">
              <Home className="mr-2 h-4 w-4" /> Go Home
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" data-testid="nf-contact-btn"
              className="rounded-none bg-transparent border-white/30 text-white hover:bg-white hover:text-[#0A2540] h-12 px-6 font-semibold">
              <ArrowLeft className="mr-2 h-4 w-4" /> Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
