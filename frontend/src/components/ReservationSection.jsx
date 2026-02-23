import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Phone, User, Send, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const timeSlots = [
  "09:00", "10:00", "11:00", "12:00", "13:00", "14:00",
  "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
];

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

const ReservationSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: null,
    time: "",
    guests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.guests) {
      toast.error("Mohon lengkapi semua field");
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/reservations`, {
        name: formData.name,
        phone: formData.phone,
        date: format(formData.date, "yyyy-MM-dd"),
        time: formData.time,
        guests: parseInt(formData.guests) || 10,
      });

      setIsSuccess(true);
      toast.success("Reservasi berhasil! Kami akan menghubungi Anda.");
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({ name: "", phone: "", date: null, time: "", guests: "" });
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Reservation error:", error);
      toast.error("Gagal membuat reservasi. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="reservation" className="py-24 bg-[#121212]" data-testid="reservation-section">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12 text-green-500" />
          </motion.div>
          <h3 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            Reservasi Berhasil!
          </h3>
          <p className="text-[#A3A3A3]">
            Terima kasih telah melakukan reservasi. Tim kami akan segera menghubungi Anda untuk konfirmasi.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="reservation"
      className="py-24 bg-[#121212] relative overflow-hidden"
      data-testid="reservation-section"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5A00]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFB000]/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#FFB000] font-medium tracking-widest uppercase text-sm">
            Reservasi
          </span>
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Pesan <span className="text-[#FF5A00]">Tempat</span>
          </h2>
          <p className="text-[#A3A3A3] max-w-xl mx-auto">
            Reservasi meja Anda sekarang untuk pengalaman makan yang tak terlupakan
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="glass rounded-3xl p-8 md:p-12"
          data-testid="reservation-form"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-[#A3A3A3] text-sm font-medium flex items-center gap-2">
                <User className="w-4 h-4" />
                Nama Lengkap
              </label>
              <Input
                type="text"
                placeholder="Masukkan nama Anda"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#1E1E1E] border-[#2A2A2A] text-white placeholder:text-[#666] h-12 focus:border-[#FF5A00]"
                data-testid="input-name"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-[#A3A3A3] text-sm font-medium flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Nomor Telepon
              </label>
              <Input
                type="tel"
                placeholder="08xx-xxxx-xxxx"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-[#1E1E1E] border-[#2A2A2A] text-white placeholder:text-[#666] h-12 focus:border-[#FF5A00]"
                data-testid="input-phone"
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="text-[#A3A3A3] text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Tanggal
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 bg-[#1E1E1E] border-[#2A2A2A] text-left font-normal hover:bg-[#2A2A2A] hover:text-white justify-start"
                    data-testid="date-picker-trigger"
                  >
                    <Calendar className="mr-2 h-4 w-4 text-[#A3A3A3]" />
                    {formData.date ? (
                      <span className="text-white">
                        {format(formData.date, "dd MMMM yyyy", { locale: id })}
                      </span>
                    ) : (
                      <span className="text-[#666]">Pilih tanggal</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-[#1E1E1E] border-[#2A2A2A]" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => setFormData({ ...formData, date })}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="bg-[#1E1E1E] text-white"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time */}
            <div className="space-y-2">
              <label className="text-[#A3A3A3] text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Waktu
              </label>
              <Select
                value={formData.time}
                onValueChange={(value) => setFormData({ ...formData, time: value })}
              >
                <SelectTrigger 
                  className="w-full h-12 bg-[#1E1E1E] border-[#2A2A2A] text-white"
                  data-testid="time-select-trigger"
                >
                  <SelectValue placeholder="Pilih waktu" />
                </SelectTrigger>
                <SelectContent className="bg-[#1E1E1E] border-[#2A2A2A] z-[100]">
                  {timeSlots.map((time) => (
                    <SelectItem
                      key={time}
                      value={time}
                      className="text-white hover:bg-[#FF5A00]/20 focus:bg-[#FF5A00]/20 focus:text-white cursor-pointer"
                    >
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Guests */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-[#A3A3A3] text-sm font-medium flex items-center gap-2">
                <Users className="w-4 h-4" />
                Jumlah Tamu
              </label>
              <Select
                value={formData.guests}
                onValueChange={(value) => setFormData({ ...formData, guests: value })}
              >
                <SelectTrigger 
                  className="w-full h-12 bg-[#1E1E1E] border-[#2A2A2A] text-white"
                  data-testid="guests-select-trigger"
                >
                  <SelectValue placeholder="Pilih jumlah tamu" />
                </SelectTrigger>
                <SelectContent className="bg-[#1E1E1E] border-[#2A2A2A] z-[100]">
                  {guestOptions.map((num) => (
                    <SelectItem
                      key={num}
                      value={num}
                      className="text-white hover:bg-[#FF5A00]/20 focus:bg-[#FF5A00]/20 focus:text-white cursor-pointer"
                    >
                      {num} {num === "1" ? "Orang" : "Orang"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-8 h-14 fire-gradient text-white font-semibold text-lg rounded-full hover:scale-[1.02] transition-transform disabled:opacity-50"
            data-testid="submit-reservation-btn"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Memproses...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                Kirim Reservasi
              </span>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default ReservationSection;
