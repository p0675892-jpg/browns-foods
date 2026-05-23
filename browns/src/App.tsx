import { useState } from "react";

type MenuItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  available: boolean;
};

const initialMenu: MenuItem[] = [
  { id: 1, name: "Chicken Shawarma", category: "Shawarma", price: 2500, available: true },
  { id: 2, name: "Beef Shawarma", category: "Shawarma", price: 2000, available: true },
  { id: 3, name: "Chicken Pizza", category: "Pizza", price: 6000, available: true },
  { id: 4, name: "Jollof Rice", category: "Rice", price: 1500, available: true },
  { id: 5, name: "Fried Rice", category: "Rice", price: 1500, available: true },
  { id: 6, name: "Zobo Drink", category: "Drinks", price: 500, available: true }
];

const WHATSAPP_NUMBER = "2348087764553";

export default function App() {
  const [menu, setMenu] = useState<MenuItem[]>(initialMenu);
  const [view, setView] = useState<"customer" | "admin">("customer");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: ""
  });

  const toggleAvailability = (id: number) => {
    setMenu(menu.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };

  const addItem = () => {
    if (!form.name || !form.category || !form.price) return;

    const newItem: MenuItem = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      price: Number(form.price),
      available: true
    };

    setMenu([...menu, newItem]);
    setForm({ name: "", category: "", price: "" });
  };

  const categories = [...new Set(menu.map(i => i.category))];

  // ✅ ITEM ORDER WHATSAPP
  const sendWhatsAppOrder = (item: MenuItem) => {
    const message = `Hello Brown's Foodies, I want to order: ${item.name} (₦${item.price})`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  // ✅ GENERAL ORDER WHATSAPP
  const openGeneralWhatsApp = () => {
    const message = `Hello Brown's Foodies, I want to place an order. Please send me your menu.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-amber-100">

      {/* HEADER */}
      <div className="bg-black text-white p-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Brown's Foodies</h1>
          <p className="text-xs opacity-70">Fast Food • Shawarma • Rice • Pizza</p>
        </div>

        <button
          onClick={() => setView(view === "customer" ? "admin" : "customer")}
          className="bg-white text-black px-3 py-1 rounded"
        >
          {view === "customer" ? "Admin" : "Customer"}
        </button>
      </div>

      <div className="p-4 max-w-5xl mx-auto">

        {/* ADMIN PANEL */}
        {view === "admin" && (
          <div className="bg-white p-4 rounded-xl shadow mb-6">
            <h2 className="font-bold mb-3">Admin Dashboard</h2>

            <div className="grid md:grid-cols-3 gap-2">
              <input
                className="border p-2 rounded"
                placeholder="Food name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                className="border p-2 rounded"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />

              <input
                className="border p-2 rounded"
                placeholder="Price"
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <button
              onClick={addItem}
              className="mt-3 bg-black text-white px-4 py-2 rounded"
            >
              Add Item
            </button>
          </div>
        )}

        {/* MENU */}
        {categories.map(cat => (
          <div key={cat} className="mb-8">
            <h2 className="text-xl font-bold mb-3">{cat}</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {menu
                .filter(i => i.category === cat)
                .map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-xl shadow">

                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p>₦{item.price}</p>

                    <p className={item.available ? "text-green-600" : "text-red-600"}>
                      {item.available ? "Available" : "Unavailable"}
                    </p>

                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => sendWhatsAppOrder(item)}
                        className="flex-1 bg-green-600 text-white py-2 rounded"
                      >
                        Order on WhatsApp
                      </button>

                      {view === "admin" && (
                        <button
                          onClick={() => toggleAvailability(item.id)}
                          className="bg-gray-800 text-white px-3 rounded"
                        >
                          Toggle
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}

        {/* FLOAT BUTTON */}
        {view === "customer" && (
          <button
            onClick={openGeneralWhatsApp}
            className="fixed bottom-5 right-5 bg-green-600 text-white px-5 py-3 rounded-full shadow-lg"
          >
            Order Now
          </button>
        )}

      </div>
    </div>
  );
}