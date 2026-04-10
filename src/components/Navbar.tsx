import { Scale, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-navy-lighter/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Scale className="w-6 h-6 text-gold" />
          <span className="font-display text-xl font-bold text-foreground">
            Anavaya
          </span>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {["Dashboard", "Upload FIR", "Analytics", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-body text-muted-foreground hover:text-gold transition-colors"
            >
              {item}
            </a>
          ))}
          <Button variant="hero" size="sm">Get Started</Button>
        </div>

        {/* Mobile */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
        >
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      {open && (
        <div className="md:hidden border-t border-navy-lighter bg-background/95 backdrop-blur-xl px-6 py-4 space-y-3">
          {["Dashboard", "Upload FIR", "Analytics", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="block text-sm font-body text-muted-foreground hover:text-gold transition-colors"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
