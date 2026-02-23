import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sayidio Alvaro",
    text: "Makanannya enak semua tp aku lebih suka pindang ikan nila, kuahnya aja terasa enak banget. Ada sambal seruit utk yg hobi lalapan.",
    rating: 5,
  },
  {
    id: 2,
    name: "Yeni Sarmili",
    text: "Ternyata lumayan juga bisa untuk 100 orang lebih. Ikan bekre bakarnya lumayan enak, sambel enak.",
    rating: 5,
  },
  {
    id: 3,
    name: "Pelanggan Setia",
    text: "Pilih menu pindang baung jumbo, kuahnya mantap, agak manis-manis seger, sambalnya banyak...",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="reviews"
      className="py-24 bg-[#1A1A1A]"
      data-testid="reviews-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FFB000] font-medium tracking-widest uppercase text-sm">
            Testimoni
          </span>
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Kata <span className="text-[#FF5A00]">Pelanggan</span>
          </h2>
          <p className="text-[#A3A3A3] max-w-2xl mx-auto">
            Ulasan langsung dari Google Maps
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              variants={itemVariants}
              className="glass-light rounded-2xl p-8 relative group hover:border-[#FF5A00]/30 transition-all duration-300"
              data-testid={`review-${review.id}`}
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#FF5A00]/20 group-hover:text-[#FF5A00]/40 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#FFB000] text-[#FFB000]"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#F5F5F5] leading-relaxed mb-6 text-base">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF5A00] to-[#FFB000] flex items-center justify-center">
                  <span className="text-white font-bold">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold">{review.name}</p>
                  <p className="text-[#A3A3A3] text-sm">Google Review</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
