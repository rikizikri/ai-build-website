import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Flame, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-[#0A0A0A] border-t border-[#2A2A2A] py-16"
      data-testid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-8 h-8 text-[#FF5A00]" />
              <span className="font-['Playfair_Display'] text-2xl font-bold text-white">
                Ikan Bakar Alin
              </span>
            </div>
            <p className="text-[#A3A3A3] leading-relaxed mb-6">
              Menyajikan hidangan ikan bakar dan pindang terbaik di Bandar Lampung sejak tahun 2010.
              Resep turun-temurun dengan cita rasa autentik.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#1E1E1E] flex items-center justify-center text-[#A3A3A3] hover:text-[#FF5A00] hover:bg-[#2A2A2A] transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#1E1E1E] flex items-center justify-center text-[#A3A3A3] hover:text-[#FF5A00] hover:bg-[#2A2A2A] transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-white mb-6">
              Lokasi
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF5A00] mt-1 flex-shrink-0" />
                <p className="text-[#A3A3A3]">
                  Jl. Kartini No.40, Palapa, Kec. Tj. Karang Pusat, Kota Bandar Lampung, Lampung 35116, Indonesia
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Jl.+Kartini+No.40,+Palapa,+Kec.+Tj.+Karang+Pusat,+Kota+Bandar+Lampung"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF5A00] hover:text-[#FFB000] transition-colors"
                data-testid="google-maps-link"
              >
                <span>Lihat di Google Maps</span>
                <span>&rarr;</span>
              </a>
            </div>
          </motion.div>

          {/* Contact & Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-white mb-6">
              Kontak & Jam Buka
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FF5A00]" />
                <p className="text-[#A3A3A3]">+62 xxx-xxxx-xxxx</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#FF5A00]" />
                <div>
                  <p className="text-white font-medium">Setiap Hari</p>
                  <p className="text-[#A3A3A3]">09.00 - 23.00 WIB</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[#1E1E1E] rounded-xl border border-[#2A2A2A]">
                <p className="text-[#FFB000] font-medium">Harga per orang</p>
                <p className="text-2xl font-['Playfair_Display'] text-white mt-1">
                  Rp 25.000 - Rp 50.000
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[#2A2A2A] text-center">
          <p className="text-[#666] text-sm">
            &copy; {new Date().getFullYear()} Ikan Bakar Alin. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
