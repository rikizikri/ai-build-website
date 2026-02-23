import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

const HeroSection = () => {
  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 hero-bg-animate"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/6872130/pexels-photo-6872130.jpeg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Smoke gradient from bottom */}
        <div className="absolute inset-0 smoke-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 bg-[#FF5A00]/20 border border-[#FF5A00]/30 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 bg-[#FF5A00] rounded-full animate-pulse" />
            <span className="text-[#FFB000] text-sm font-medium tracking-wide">
              Buka Setiap Hari 09.00 - 23.00
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Sensasi{" "}
            <span className="text-[#FF5A00]">Ikan Bakar</span>
            <br />& <span className="text-[#FFB000]">Pindang Baung</span>
            <br />
            <span className="text-3xl sm:text-4xl md:text-5xl">
              Terbaik di Bandar Lampung
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-[#A3A3A3] text-lg sm:text-xl max-w-2xl mx-auto mb-10"
          >
            Nikmati kelezatan ikan bakar dan pindang dengan resep turun-temurun.
            Harga mulai dari Rp 25.000 - Rp 50.000 per orang.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={scrollToMenu}
              className="fire-gradient text-white font-semibold px-8 py-6 text-lg rounded-full pulse-glow hover:scale-105 transition-transform"
              data-testid="hero-menu-btn"
            >
              Lihat Menu
            </Button>
            <Button
              onClick={() => {
                const el = document.getElementById("reservation");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              variant="outline"
              className="border-2 border-[#FF5A00] text-[#FF5A00] hover:bg-[#FF5A00] hover:text-white font-semibold px-8 py-6 text-lg rounded-full transition-all"
              data-testid="hero-reserve-btn"
            >
              Pesan Tempat
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-[#A3A3A3] cursor-pointer"
            onClick={scrollToMenu}
          >
            <ChevronDown size={32} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
