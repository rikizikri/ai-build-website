import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Flame, LogOut, UtensilsCrossed, CalendarCheck, Plus, Edit, Trash2,
  Check, X, Clock, Users, Phone, Calendar
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("menu");
  const [menuItems, setMenuItems] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuDialogOpen, setIsMenuDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [menuForm, setMenuForm] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
    category: "",
    is_featured: false,
  });

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [menuRes, resRes] = await Promise.all([
        axios.get(`${API}/menu`),
        axios.get(`${API}/reservations`, axiosConfig),
      ]);
      setMenuItems(menuRes.data);
      setReservations(resRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/admin");
  };

  const resetMenuForm = () => {
    setMenuForm({
      name: "",
      description: "",
      price: "",
      image_url: "",
      category: "",
      is_featured: false,
    });
    setEditingItem(null);
  };

  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...menuForm,
        price: parseInt(menuForm.price),
      };

      if (editingItem) {
        await axios.put(`${API}/menu/${editingItem.id}`, data, axiosConfig);
        toast.success("Menu berhasil diupdate!");
      } else {
        await axios.post(`${API}/menu`, data, axiosConfig);
        toast.success("Menu berhasil ditambahkan!");
      }
      setIsMenuDialogOpen(false);
      resetMenuForm();
      fetchData();
    } catch (error) {
      toast.error("Gagal menyimpan menu");
    }
  };

  const handleEditMenu = (item) => {
    setEditingItem(item);
    setMenuForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      image_url: item.image_url,
      category: item.category,
      is_featured: item.is_featured,
    });
    setIsMenuDialogOpen(true);
  };

  const handleDeleteMenu = async (id) => {
    if (!window.confirm("Yakin ingin menghapus menu ini?")) return;
    try {
      await axios.delete(`${API}/menu/${id}`, axiosConfig);
      toast.success("Menu berhasil dihapus!");
      fetchData();
    } catch (error) {
      toast.error("Gagal menghapus menu");
    }
  };

  const handleUpdateReservationStatus = async (id, status) => {
    try {
      await axios.put(`${API}/reservations/${id}`, { status }, axiosConfig);
      toast.success("Status reservasi diupdate!");
      fetchData();
    } catch (error) {
      toast.error("Gagal mengupdate status");
    }
  };

  const handleDeleteReservation = async (id) => {
    if (!window.confirm("Yakin ingin menghapus reservasi ini?")) return;
    try {
      await axios.delete(`${API}/reservations/${id}`, axiosConfig);
      toast.success("Reservasi berhasil dihapus!");
      fetchData();
    } catch (error) {
      toast.error("Gagal menghapus reservasi");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: "status-pending",
      confirmed: "status-confirmed",
      cancelled: "status-cancelled",
    };
    const labels = {
      pending: "Menunggu",
      confirmed: "Dikonfirmasi",
      cancelled: "Dibatalkan",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#121212]" data-testid="admin-dashboard">
      {/* Header */}
      <header className="bg-[#1E1E1E] border-b border-[#2A2A2A] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Flame className="w-8 h-8 text-[#FF5A00]" />
              <span className="font-['Playfair_Display'] text-xl font-bold text-white">
                Admin Dashboard
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[#A3A3A3] hidden sm:block">
                Halo, <span className="text-white">{user.name}</span>
              </span>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-[#2A2A2A] text-[#A3A3A3] hover:text-white hover:border-[#FF5A00]"
                data-testid="logout-btn"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === "menu"
                ? "bg-[#FF5A00] text-white"
                : "bg-[#1E1E1E] text-[#A3A3A3] hover:text-white"
            }`}
            data-testid="tab-menu"
          >
            <UtensilsCrossed className="w-5 h-5" />
            Menu ({menuItems.length})
          </button>
          <button
            onClick={() => setActiveTab("reservations")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === "reservations"
                ? "bg-[#FF5A00] text-white"
                : "bg-[#1E1E1E] text-[#A3A3A3] hover:text-white"
            }`}
            data-testid="tab-reservations"
          >
            <CalendarCheck className="w-5 h-5" />
            Reservasi ({reservations.length})
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-[#FF5A00] border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : (
          <>
            {/* Menu Tab */}
            {activeTab === "menu" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                data-testid="menu-management"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-['Playfair_Display'] text-2xl font-bold text-white">
                    Kelola Menu
                  </h2>
                  <Dialog open={isMenuDialogOpen} onOpenChange={(open) => {
                    setIsMenuDialogOpen(open);
                    if (!open) resetMenuForm();
                  }}>
                    <DialogTrigger asChild>
                      <Button className="fire-gradient text-white" data-testid="add-menu-btn">
                        <Plus className="w-5 h-5 mr-2" />
                        Tambah Menu
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#1E1E1E] border-[#2A2A2A] text-white max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="font-['Playfair_Display'] text-xl">
                          {editingItem ? "Edit Menu" : "Tambah Menu Baru"}
                        </DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleMenuSubmit} className="space-y-4 mt-4">
                        <div>
                          <label className="text-[#A3A3A3] text-sm">Nama Menu</label>
                          <Input
                            value={menuForm.name}
                            onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                            className="bg-[#121212] border-[#2A2A2A] text-white mt-1"
                            required
                            data-testid="menu-form-name"
                          />
                        </div>
                        <div>
                          <label className="text-[#A3A3A3] text-sm">Deskripsi</label>
                          <Textarea
                            value={menuForm.description}
                            onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                            className="bg-[#121212] border-[#2A2A2A] text-white mt-1"
                            required
                            data-testid="menu-form-description"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[#A3A3A3] text-sm">Harga (Rp)</label>
                            <Input
                              type="number"
                              value={menuForm.price}
                              onChange={(e) => setMenuForm({ ...menuForm, price: e.target.value })}
                              className="bg-[#121212] border-[#2A2A2A] text-white mt-1"
                              required
                              data-testid="menu-form-price"
                            />
                          </div>
                          <div>
                            <label className="text-[#A3A3A3] text-sm">Kategori</label>
                            <Select
                              value={menuForm.category}
                              onValueChange={(value) => setMenuForm({ ...menuForm, category: value })}
                            >
                              <SelectTrigger className="bg-[#121212] border-[#2A2A2A] text-white mt-1" data-testid="menu-form-category">
                                <SelectValue placeholder="Pilih kategori" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#1E1E1E] border-[#2A2A2A]">
                                <SelectItem value="Signature" className="text-white">Signature</SelectItem>
                                <SelectItem value="Bakar" className="text-white">Bakar</SelectItem>
                                <SelectItem value="Paket" className="text-white">Paket</SelectItem>
                                <SelectItem value="Sambal" className="text-white">Sambal</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <label className="text-[#A3A3A3] text-sm">URL Gambar</label>
                          <Input
                            value={menuForm.image_url}
                            onChange={(e) => setMenuForm({ ...menuForm, image_url: e.target.value })}
                            className="bg-[#121212] border-[#2A2A2A] text-white mt-1"
                            placeholder="https://..."
                            required
                            data-testid="menu-form-image"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="is_featured"
                            checked={menuForm.is_featured}
                            onChange={(e) => setMenuForm({ ...menuForm, is_featured: e.target.checked })}
                            className="w-4 h-4"
                            data-testid="menu-form-featured"
                          />
                          <label htmlFor="is_featured" className="text-[#A3A3A3] text-sm">
                            Tampilkan sebagai menu favorit
                          </label>
                        </div>
                        <div className="flex gap-3 pt-4">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setIsMenuDialogOpen(false)}
                            className="flex-1 border-[#2A2A2A] text-[#A3A3A3]"
                          >
                            Batal
                          </Button>
                          <Button type="submit" className="flex-1 fire-gradient text-white" data-testid="menu-form-submit">
                            {editingItem ? "Update" : "Simpan"}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Menu Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {menuItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl overflow-hidden"
                      data-testid={`admin-menu-item-${item.id}`}
                    >
                      <div className="aspect-video relative">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        {item.is_featured && (
                          <span className="absolute top-2 right-2 bg-[#FF5A00] text-white text-xs px-2 py-1 rounded-full">
                            Favorit
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-white font-semibold">{item.name}</h3>
                            <span className="text-[#FFB000] text-sm">{item.category}</span>
                          </div>
                          <span className="text-[#10B981] font-semibold">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <p className="text-[#A3A3A3] text-sm line-clamp-2 mb-4">
                          {item.description}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditMenu(item)}
                            className="flex-1 border-[#2A2A2A] text-[#A3A3A3] hover:text-white"
                            data-testid={`edit-menu-${item.id}`}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteMenu(item.id)}
                            className="border-red-500/30 text-red-500 hover:bg-red-500/10"
                            data-testid={`delete-menu-${item.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Reservations Tab */}
            {activeTab === "reservations" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                data-testid="reservations-management"
              >
                <h2 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-6">
                  Daftar Reservasi
                </h2>

                {reservations.length === 0 ? (
                  <div className="text-center py-12 bg-[#1E1E1E] rounded-xl">
                    <CalendarCheck className="w-16 h-16 text-[#2A2A2A] mx-auto mb-4" />
                    <p className="text-[#A3A3A3]">Belum ada reservasi</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reservations.map((res) => (
                      <div
                        key={res.id}
                        className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-6"
                        data-testid={`reservation-${res.id}`}
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <h3 className="text-white font-semibold text-lg">{res.name}</h3>
                              {getStatusBadge(res.status)}
                            </div>
                            <div className="flex flex-wrap gap-4 text-[#A3A3A3] text-sm">
                              <span className="flex items-center gap-1">
                                <Phone className="w-4 h-4" />
                                {res.phone}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {res.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {res.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                {res.guests} orang
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {res.status === "pending" && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleUpdateReservationStatus(res.id, "confirmed")}
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                  data-testid={`confirm-res-${res.id}`}
                                >
                                  <Check className="w-4 h-4 mr-1" />
                                  Konfirmasi
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateReservationStatus(res.id, "cancelled")}
                                  className="border-red-500/30 text-red-500 hover:bg-red-500/10"
                                  data-testid={`cancel-res-${res.id}`}
                                >
                                  <X className="w-4 h-4 mr-1" />
                                  Tolak
                                </Button>
                              </>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteReservation(res.id)}
                              className="border-[#2A2A2A] text-[#A3A3A3] hover:text-white"
                              data-testid={`delete-res-${res.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
