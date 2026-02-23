import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Flame } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Menu", id: "menu" },
    { name: "Ulasan", id: "reviews" },
    { name: "Reservasi", id: "reservation" },
    { name: "Lokasi", id: "footer" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#121212]/95 backdrop-blur-lg border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
      style={{
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
      }}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="/"
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            data-testid="navbar-logo"
          >
            <Flame className="w-8 h-8 text-[#FF5A00]" />
            <span className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-white">
              Ikan Bakar Alin
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-[#A3A3A3] hover:text-white transition-colors font-medium tracking-wide"
                data-testid={`nav-link-${link.id}`}
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("reservation")}
              className="bg-[#FF5A00] hover:bg-[#E04F00] text-white font-semibold px-6 py-2 rounded-full glow-orange"
              data-testid="nav-reserve-btn"
            >
              Pesan Tempat
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-btn"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass rounded-2xl p-6 mt-2 mb-4"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-[#A3A3A3] hover:text-white transition-colors font-medium text-left py-2"
                  data-testid={`mobile-nav-link-${link.id}`}
                >
                  {link.name}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("reservation")}
                className="bg-[#FF5A00] hover:bg-[#E04F00] text-white font-semibold px-6 py-3 rounded-full mt-2"
                data-testid="mobile-reserve-btn"
              >
                Pesan Tempat
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
