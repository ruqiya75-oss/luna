import React, { useState } from "react";
import { ShoppingBag, Heart, Search, ArrowRight, X, Menu, Phone, Mail, MapPin, Star } from "lucide-react";

export default function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  const products = [
    { id: 1, name: "Luxury Evening Dress", price: 129, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800" },
    { id: 2, name: "Elegant Beige Collection", price: 99, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800" },
    { id: 3, name: "Premium Black Outfit", price: 149, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800" },
    { id: 4, name: "Luxury Casual Wear", price: 89, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800" },
    { id: 5, name: "Rose Gold Gown", price: 179, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800" },
    { id: 6, name: "Chic Summer Dress", price: 109, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800" },
    { id: 7, name: "Velvet Night Dress", price: 159, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800" },
    { id: 8, name: "Satin Wrap Dress", price: 119, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800" },
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.find((w) => w.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter((w) => w.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const total = cart.reduce((a, b) => a + b.price, 0);

  const handleContactSubmit = () => {
    if (contactForm.name && contactForm.email && contactForm.message) {
      setContactSent(true);
      setContactForm({ name: "", phone: "", email: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1EC] text-gray-800 font-sans">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 bg-white shadow-sm sticky top-0 z-40">
        <h1
          className="text-2xl font-bold text-[#D4A373] cursor-pointer"
          onClick={() => setPage("home")}
        >
          LUNA VOGUE
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <span className="cursor-pointer hover:text-[#D4A373] transition" onClick={() => setPage("home")}>Home</span>
          <span className="cursor-pointer hover:text-[#D4A373] transition" onClick={() => setPage("shop")}>Shop</span>
          <span className="cursor-pointer hover:text-[#D4A373] transition" onClick={() => setPage("home")}>Collections</span>
          <span className="cursor-pointer hover:text-[#D4A373] transition" onClick={() => setPage("contact")}>Contact</span>
        </div>

        <div className="flex gap-4 items-center">
          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-full gap-2">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-24"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage("shop"); }}
            />
          </div>
          {/* Wishlist */}
          <div className="relative cursor-pointer" onClick={() => setPage("wishlist")}>
            <Heart size={22} className={wishlist.length > 0 ? "fill-red-400 text-red-400" : ""} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-400 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </div>

          {/* Cart */}
          <div className="relative cursor-pointer" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#D4A373] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={24} />
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 flex flex-col gap-4 text-sm font-medium z-30">
          <span className="cursor-pointer" onClick={() => { setPage("home"); setMenuOpen(false); }}>Home</span>
          <span className="cursor-pointer" onClick={() => { setPage("shop"); setMenuOpen(false); }}>Shop</span>
          <span className="cursor-pointer" onClick={() => { setPage("contact"); setMenuOpen(false); }}>Contact</span>
          <span className="cursor-pointer" onClick={() => { setPage("wishlist"); setMenuOpen(false); }}>Wishlist</span>
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full gap-2">
            <Search size={16} />
            <input
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-full"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage("shop"); setMenuOpen(false); }}
            />
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setCartOpen(false)} />
          <div className="relative w-80 h-full bg-white shadow-2xl p-6 flex flex-col z-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Your Cart ({cart.length})</h2>
              <X size={20} className="cursor-pointer" onClick={() => setCartOpen(false)} />
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <p className="text-gray-400 text-center mt-10">Your cart is empty</p>
              ) : (
                cart.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 border-b pb-3">
                    <img src={item.image} className="w-14 h-14 object-cover rounded-lg" alt={item.name} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-[#D4A373] font-bold">${item.price}</p>
                    </div>
                    <X size={16} className="cursor-pointer text-gray-400 hover:text-red-400" onClick={() => removeFromCart(i)} />
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="pt-4 border-t">
                <div className="flex justify-between font-bold text-lg mb-4">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); setPage("checkout"); }}
                  className="w-full bg-[#1F4B43] text-white py-3 rounded-xl font-semibold hover:bg-[#163a34] transition"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          {/* Hero */}
          <section className="px-6 lg:px-20 py-16 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[4px] text-xs text-gray-400">New Season Collection</p>
              <h1 className="text-5xl md:text-6xl font-serif leading-tight mt-4">
                Live Beautifully.<br />
                <span className="italic text-[#D4A373]">Shop Effortlessly.</span>
              </h1>
              <p className="mt-6 text-gray-500 max-w-lg">
                Curated styles, premium quality, and timeless elegance for the modern woman.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <button
                  onClick={() => setPage("shop")}
                  className="bg-[#1F4B43] text-white px-8 py-4 rounded-full flex items-center gap-2 hover:bg-[#163a34] transition"
                >
                  Shop Now <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => setPage("contact")}
                  className="border border-[#1F4B43] text-[#1F4B43] px-8 py-4 rounded-full hover:bg-[#1F4B43] hover:text-white transition"
                >
                  Contact Us
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute w-80 h-80 bg-[#EBCACA] rounded-full top-10 left-10 blur-sm"></div>
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200"
                alt="model"
                className="relative rounded-3xl z-10 w-full object-cover shadow-2xl"
              />
            </div>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6 lg:px-20 py-12 text-center bg-white">
            {[["10K+", "Happy Customers"], ["500+", "Products"], ["98%", "Satisfaction"], ["50+", "Cities Served"]].map(([num, label]) => (
              <div key={label}>
                <h2 className="text-4xl font-bold text-[#D4A373]">{num}</h2>
                <p className="text-gray-500 mt-1">{label}</p>
              </div>
            ))}
          </section>

          {/* Categories */}
          <section className="px-6 lg:px-20 py-16">
            <h2 className="text-4xl text-center font-serif mb-12">Shop By Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: "Dresses", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
                { name: "Handbags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
                { name: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
                { name: "Accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500" },
              ].map((cat) => (
                <div key={cat.name} className="text-center cursor-pointer group" onClick={() => setPage("shop")}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-36 h-36 rounded-full object-cover mx-auto shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <h3 className="mt-4 font-semibold">{cat.name}</h3>
                </div>
              ))}
            </div>
          </section>
          {/* New Arrivals */}
          <section className="px-6 lg:px-20 py-10">
            <h2 className="text-4xl font-serif text-center mb-10">New Arrivals</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 4).map((item) => (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="h-72 w-full object-cover" />
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="absolute top-3 right-3 bg-white rounded-full p-2 shadow"
                    >
                      <Heart size={16} className={wishlist.find(w => w.id === item.id) ? "fill-red-400 text-red-400" : "text-gray-400"} />
                    </button>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-[#D4A373] font-bold mt-1">${item.price}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full mt-4 bg-[#1F2937] text-white py-3 rounded-xl hover:bg-[#374151] transition"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <button onClick={() => setPage("shop")} className="border border-[#1F4B43] text-[#1F4B43] px-10 py-3 rounded-full hover:bg-[#1F4B43] hover:text-white transition">
                View All Products
              </button>
            </div>
          </section>

          {/* Promo Banner */}
          <section className="px-6 lg:px-20 py-16">
            <div className="bg-[#EBCACA] rounded-[40px] p-10 text-center">
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">Limited Time</p>
              <h2 className="text-4xl font-serif">Get 30% Off This Season</h2>
              <p className="mt-4 text-gray-600">Exclusive boutique offers for Luna Vogue members.</p>
              <button onClick={() => setPage("shop")} className="mt-6 bg-[#1F4B43] text-white px-8 py-3 rounded-full hover:bg-[#163a34] transition">
                Shop The Sale
              </button>
            </div>
          </section>

          {/* Reviews */}
          <section className="px-6 lg:px-20 py-20 bg-white">
            <h2 className="text-4xl text-center font-serif mb-12">Customer Reviews</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { review: "Amazing quality and beautiful designs. I wear Luna Vogue to every event!", name: "Sarah Khan" },
                { review: "Fast delivery and premium packaging. Best boutique I've ordered from.", name: "Ayesha Noor" },
                { review: "My absolute favorite online boutique. The quality is unmatched!", name: "Fatima Ali" },
              ].map((r, i) => (
                <div key={i} className="bg-[#F6F1EC] p-8 rounded-3xl">
                  <div className="flex gap-1 text-yellow-400">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                  </div>
                  <p className="mt-4 text-gray-600">{r.review}</p>
                  <h4 className="mt-4 font-bold">{r.name}</h4>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter */}
          <section className="px-6 lg:px-20 py-20">
            <div className="bg-[#1F4B43] rounded-[40px] p-12 text-center text-white">
              <h2 className="text-4xl font-serif">Join Our Fashion Community</h2>
              <p className="mt-4 text-green-200">Get exclusive discounts and new arrivals in your inbox.</p>
              {subscribed ? (
                <p className="mt-8 text-xl font-semibold text-[#D4A373]">🎉 Thank you for subscribing!</p>
              ) : (
                <div className="mt-8 flex justify-center gap-4 flex-wrap">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="px-6 py-4 rounded-full text-black w-72 outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    onClick={() => { if (email) setSubscribed(true); }}
                    className="bg-[#D4A373] px-8 py-4 rounded-full hover:bg-[#c48f5e] transition font-semibold"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </div>
          </section>
        </>
      )}
      {/* SHOP PAGE */}
      {page === "shop" && (
        <section className="px-6 lg:px-20 py-16">
          <h2 className="text-4xl font-serif text-center mb-4">All Products</h2>
          <p className="text-center text-gray-500 mb-10">Discover our full luxury collection</p>
          <div className="flex justify-center mb-8">
            <div className="flex items-center bg-white border px-4 py-3 rounded-full gap-2 shadow-sm w-full max-w-sm">
              <Search size={18} className="text-gray-400" />
              <input
                placeholder="Search products..."
                className="outline-none text-sm w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          {filteredProducts.length === 0 ? (
            <p className="text-center text-gray-400 py-20">No products found.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((item) => (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="h-72 w-full object-cover" />
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="absolute top-3 right-3 bg-white rounded-full p-2 shadow"
                    >
                      <Heart size={16} className={wishlist.find(w => w.id === item.id) ? "fill-red-400 text-red-400" : "text-gray-400"} />
                    </button>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-[#D4A373] font-bold mt-1">${item.price}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full mt-4 bg-[#1F2937] text-white py-3 rounded-xl hover:bg-[#374151] transition"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* WISHLIST PAGE */}
      {page === "wishlist" && (
        <section className="px-6 lg:px-20 py-16">
          <h2 className="text-4xl font-serif text-center mb-10">My Wishlist</h2>
          {wishlist.length === 0 ? (
            <div className="text-center py-20">
              <Heart size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-400">Your wishlist is empty.</p>
              <button onClick={() => setPage("shop")} className="mt-6 bg-[#1F4B43] text-white px-8 py-3 rounded-full">Browse Products</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlist.map((item) => (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-md">
                  <img src={item.image} alt={item.name} className="h-64 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-[#D4A373] font-bold mt-1">${item.price}</p>
                    <div className="flex gap-2 mt-4">
                      <button onClick={() => addToCart(item)} className="flex-1 bg-[#1F2937] text-white py-2 rounded-xl text-sm hover:bg-[#374151] transition">Add to Cart</button>
                      <button onClick={() => toggleWishlist(item)} className="px-3 py-2 border border-red-300 rounded-xl text-red-400 hover:bg-red-50 transition"><X size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* CHECKOUT PAGE */}
      {page === "checkout" && (
        <section className="px-6 lg:px-20 py-16 max-w-3xl mx-auto">
          <h2 className="text-4xl font-serif text-center mb-10">Checkout</h2>
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400">Your cart is empty.</p>
              <button onClick={() => setPage("shop")} className="mt-6 bg-[#1F4B43] text-white px-8 py-3 rounded-full">Continue Shopping</button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="space-y-4 mb-6">
                {cart.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 border-b pb-4">
                    <img src={item.image} className="w-16 h-16 object-cover rounded-xl" alt={item.name} />
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-[#D4A373]">${item.price}</p>
                    </div>
                    <X size={16} className="cursor-pointer text-gray-400 hover:text-red-400" onClick={() => removeFromCart(i)} />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xl font-bold mb-8 pt-2 border-t">
                <span>Total ({cart.length} items)</span>
                <span className="text-[#D4A373]">${total}</span>
              </div>
              <div className="grid gap-4 mb-6">
                <input placeholder="Full Name" className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373]" />
                <input placeholder="Email Address" className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373]" />
                <input placeholder="Shipping Address" className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373]" />
                <input placeholder="Card Number" className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373]" />
              </div>
              <button
                onClick={() => { setCart([]); setPage("home"); alert("Order placed successfully! 🎉"); }}
                className="w-full bg-[#1F4B43] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#163a34] transition"
              >
                Place Order — ${total}
              </button>
            </div>
          )}
        </section>
      )}

      {/* CONTACT PAGE */}
      {page === "contact" && (
        <section className="px-6 lg:px-20 py-16">
          <div className="text-center mb-12">
            <p className="uppercase tracking-widest text-xs text-gray-400">Get In Touch</p>
            <h1 className="text-5xl font-serif font-bold mt-2">Contact Us</h1>
            <p className="text-gray-500 mt-3">We'd love to hear from you. Reach out anytime.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-5xl mx-auto">
            <div>
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
                className="rounded-2xl h-full w-full object-cover min-h-64"
                alt="contact"
              />
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6">Send Us A Message</h2>
              {contactSent ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-[#1F4B43]">Message Sent!</h3>
                  <p className="text-gray-500 mt-2">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setContactSent(false)} className="mt-6 text-[#D4A373] underline">Send another message</button>
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    placeholder="Your Name *"
                    className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373] transition"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                  <input
                    placeholder="Phone Number"
                    className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373] transition"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  />
                  <input
                    placeholder="Email Address *"
                    className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373] transition"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                  <textarea
                    placeholder="Your Message *"
                    className="w-full p-4 border rounded-xl outline-none focus:border-[#D4A373] transition h-32 resize-none"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                  <button
                    onClick={handleContactSubmit}
                    className="w-full bg-[#1F4B43] text-white py-4 rounded-xl font-semibold hover:bg-[#163a34] transition"
                  >
                    Send Message
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10 text-center max-w-5xl mx-auto">
            {[
              { icon: <Phone size={24} className="mx-auto text-[#D4A373]" />, title: "Phone", info: "+1 (234) 567-8900" },
              { icon: <Mail size={24} className="mx-auto text-[#D4A373]" />, title: "Email", info: "hello@lunavogue.com" },
              { icon: <MapPin size={24} className="mx-auto text-[#D4A373]" />, title: "Location", info: "New York, NY 10001" },
            ].map((c, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
                {c.icon}
                <h4 className="font-bold mt-3">{c.title}</h4>
                <p className="text-gray-500 text-sm mt-1">{c.info}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* FOOTER */}
      <footer className="bg-[#1F2937] text-white py-12 mt-10">
        <div className="px-6 lg:px-20 grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h2 className="text-2xl text-[#D4A373] font-bold mb-3">LUNA VOGUE</h2>
            <p className="text-gray-400 text-sm">Luxury Boutique Fashion for the modern woman.</p>
          </div>
          {[
            { title: "Shop", links: ["New Arrivals", "Dresses", "Accessories", "Sale"] },
            { title: "Help", links: ["FAQs", "Shipping", "Returns", "Size Guide"] },
            { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l} className="text-gray-400 text-sm hover:text-[#D4A373] cursor-pointer transition">{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-gray-500 text-sm px-6">
          © 2024 Luna Vogue. All rights reserved.
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/911234567890"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl text-2xl hover:bg-green-600 transition z-30"
        title="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  );
}