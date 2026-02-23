import { motion } from "framer-motion";
import { Flame } from "lucide-react";

const MenuSection = ({ menuItems, loading }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Determine bento class based on index and is_featured
  const getBentoClass = (item, index) => {
    if (item.is_featured && index === 0) return "bento-featured";
    if (index === 2) return "bento-tall";
    return "";
  };

  if (loading) {
    return (
      <section id="menu" className="py-24 bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#FF5A00] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-[#A3A3A3] mt-4">Memuat menu...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-24 bg-[#121212]" data-testid="menu-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Flame className="w-6 h-6 text-[#FF5A00]" />
            <span className="text-[#FFB000] font-medium tracking-widest uppercase text-sm">
              Menu Kami
            </span>
            <Flame className="w-6 h-6 text-[#FF5A00]" />
          </div>
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mb-4">
            Hidangan <span className="text-[#FF5A00]">Spesial</span>
          </h2>
          <p className="text-[#A3A3A3] max-w-2xl mx-auto">
            Pilihan menu ikan bakar dan pindang terbaik dengan bumbu rahasia keluarga
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bento-grid"
        >
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className={`menu-card relative overflow-hidden rounded-2xl bg-[#1E1E1E] border border-[#2A2A2A] group cursor-pointer ${getBentoClass(item, index)}`}
              data-testid={`menu-item-${item.id}`}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full min-h-[250px] md:min-h-[200px] flex flex-col justify-end p-6">
                {/* Featured badge */}
                {item.is_featured && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#FF5A00] text-white text-xs font-bold px-3 py-1 rounded-full">
                      Favorit
                    </span>
                  </div>
                )}

                {/* Category */}
                <span className="text-[#FFB000] text-sm font-medium tracking-wide mb-2">
                  {item.category}
                </span>

                {/* Name */}
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-white mb-2">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-[#A3A3A3] text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="bg-[#FFB000]/20 text-[#FFB000] font-semibold px-4 py-2 rounded-full text-sm">
                    {formatPrice(item.price)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
