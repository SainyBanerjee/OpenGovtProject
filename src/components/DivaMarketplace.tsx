import React, { useState, useEffect } from "react";
import { UserProfile, SurveyAnswers, DivaProduct } from "../types";
import { MOCK_DIVA_PRODUCTS } from "../data";
import { ShoppingBag, Heart, Sparkles, RefreshCw, Check, ArrowLeft, Trash2, Play } from "lucide-react";

interface DivaMarketplaceProps {
  userProfile: UserProfile;
  surveyAnswers: SurveyAnswers;
  onBack: () => void;
}

export default function DivaMarketplace({ userProfile, surveyAnswers, onBack }: DivaMarketplaceProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [products, setProducts] = useState<DivaProduct[]>(MOCK_DIVA_PRODUCTS);
  const [cart, setCart] = useState<Array<{ product: DivaProduct; size: string; qty: number }>>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState<boolean>(false);

  // Quick categories
  const categories = ["All", "Intimates", "Diva Headwear", "Skin Care", "Comfort Wear", "Nutrition Support", "Fashion"];

  const fetchDivaProducts = async () => {
    setLoading(true);
    try {
      const resp = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "diva",
          surveyAnswers,
          userProfile
        })
      });
      const result = await resp.json();
      if (result && Array.isArray(result.data)) {
        setProducts(result.data);
      } else {
        setProducts(MOCK_DIVA_PRODUCTS);
      }
    } catch (e) {
      console.warn("Diva API proxy error, falling back to local pre-vetted products.", e);
      setProducts(MOCK_DIVA_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDivaProducts();
  }, [surveyAnswers]);

  const toggleLike = (id: string) => {
    setLikedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product: DivaProduct, size: string = "M") => {
    setCart(prev => {
      const matchIdx = prev.findIndex(item => item.product.id === product.id && item.size === size);
      if (matchIdx > -1) {
        const copy = [...prev];
        copy[matchIdx].qty += 1;
        copy[matchIdx].qty += 1;
        return copy;
      }
      return [...prev, { product, size, qty: 1 }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.size === size)));
  };

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => {
      const priceNumeric = parseFloat(item.product.price.replace(/[^\d.]/g, "")) || 0;
      return acc + (priceNumeric * item.qty);
    }, 0);
  };

  const handleCheckout = () => {
    setShowCheckoutSuccess(true);
    setCart([]);
  };

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category.toLowerCase().trim().includes(selectedCategory.toLowerCase().trim()));

  return (
    <div className="space-y-8 animate-fade-in text-[#4E3E3D] max-w-5xl mx-auto">
      
      {/* Header Banner - light theme elegant styling */}
      <div className="bg-gradient-to-br from-[#FFECE8] to-[#FFD393]/30 rounded-3xl p-6 md:p-8 border border-[#E05C71]/15 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFD393]/10 rounded-full blur-3xl -z-10" />

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="p-2.5 bg-[#FFECE8] hover:bg-[#FFECE8]/85 rounded-full transition-colors text-[#E05C71] cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>
            <span className="px-3.5 py-1 bg-[#FFECE8] text-[#E05C71] text-xs font-black rounded-full border border-[#E05C71]/13 uppercase tracking-widest font-mono">
              ★ Reclaim Your Style Spark ★
            </span>
          </div>
          <span className="text-xs text-[#FFA07A] font-mono font-black tracking-widest uppercase">Fighter Souls Boutique 👑</span>
        </div>

        <h2 className="font-sans font-black text-3.5xl text-[#4E3E3D] tracking-tight leading-none">
          "Let's style up like a beautiful diva!" 💖✨
        </h2>
        <p className="font-sans text-sm md:text-base text-slate-600 max-w-2xl mt-3 leading-relaxed font-semibold">
          Who says healing should dim your radiance? Wear your crown proudly! Discover silky soft headwraps, cooling botanical balms, and pocketed intimates designed specifically for mastectomy scars, sensitive scalps, and radiation relief. Ask for subsidies direct from BCF Singapore!
        </p>

        {/* Curated Fighter Souls Showcases (div:nth-of-type(2)) */}
        <div className="mt-5 p-4 md:p-5 bg-white/75 backdrop-blur-xs rounded-2xl border-2 border-dashed border-[#E05C71]/20 space-y-3 shadow-xs">
          <span className="text-[10px] bg-[#FFECE8] text-[#E05C71] font-mono font-black tracking-widest px-3 py-1 rounded-full uppercase border border-[#E05C71]/12 inline-block">
            ★ Curated Fighter Souls & Style Curators ★
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                name: "Sarah Lim",
                role: "Survivor since 2021",
                quote: "“Strength is a quiet voice saying: I will try again tomorrow.”",
                fav: "Mulberry Silk Wrapper"
              },
              {
                name: "Meera Krishnan",
                role: "Active Recovery Pioneer",
                quote: "“Beauty is never lost when our hair sheds—it is revealed in our clear eyes.”",
                fav: "Aura Lace Comfort Bra"
              },
              {
                name: "Fatimah Shah",
                role: "Wellness Champion",
                quote: "“Be incredibly gentle to your skin and spirit. Every step is high victory.”",
                fav: "Aloe & Calendula Mist"
              },
              {
                name: "Elizabeth Tan",
                role: "Lifestyle Ambassador",
                quote: "“Empowered fashion reminds us who we are: elegant and completely whole.”",
                fav: "Linen Kimono Robe"
              }
            ].map((soul, idx) => (
              <div key={idx} className="bg-white/95 p-3 rounded-2xl border border-rose-100 flex flex-col justify-between shadow-xxs transition-all hover:border-rose-300">
                <div>
                  <h4 className="font-sans font-black text-xs text-[#4E3E3D]">{soul.name}</h4>
                  <p className="text-[9px] text-[#FFA07A] font-mono font-bold leading-none mb-1 text-right">{soul.role}</p>
                  <p className="text-[10.5px] font-sans text-slate-500 italic leading-snug mt-1">
                    {soul.quote}
                  </p>
                </div>
                <div className="mt-2 text-[9px] bg-[#FFECE8] px-2 py-0.5 rounded-full border border-rose-100/50 text-[#E05C71] font-black w-max">
                  Curated: {soul.fav}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Pill Filters (div:nth-of-type(3)) */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              id={`diva_cat_${cat.replace(/\s+/g, '_')}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-sans font-black transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#E05C71] text-white border-[#E05C71] shadow-md scale-105"
                  : "bg-white text-[#4E3E3D] border-[#E05C71]/15 hover:bg-[#FFECE8]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Product Catalog Column */}
        <div className="lg:col-span-2 space-y-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-3 bg-white rounded-3xl border border-[#E05C71]/15">
              <RefreshCw className="animate-spin text-[#E05C71]" size={32} />
              <p className="font-sans text-base text-slate-500 italic">Curating beautiful wellness & style choices for our fighter souls...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {filteredProducts.map((p) => {
                const isLiked = likedIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className="bg-white rounded-3xl border border-[#E05C71]/10 shadow-sm hover:shadow-md hover:border-[#E05C71]/40 transition-all overflow-hidden flex flex-col justify-between"
                  >
                    {/* Visual Placeholder Frame with Diva Quote */}
                    <div className="bg-gradient-to-br from-[#E05C71] to-[#FFA07A] p-6 text-white relative aspect-[2/1] flex flex-col justify-between">
                      <div className="absolute top-2 right-2 flex gap-1 bg-black/15 p-1 rounded-full backdrop-blur-sm">
                        <button
                          id={`diva_like_${p.id}`}
                          onClick={() => toggleLike(p.id)}
                          className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                            isLiked ? "text-rose-200 scale-110" : "text-white"
                          }`}
                        >
                          <Heart size={15} fill={isLiked ? "currentColor" : "none"} />
                        </button>
                      </div>

                      <span className="text-[10px] font-mono tracking-widest uppercase font-black opacity-90 px-2 py-0.5 bg-white/10 rounded-full w-max">
                        {p.category}
                      </span>

                      <div>
                        <p className="font-sans font-black text-sm leading-normal italic text-[#FFECE8] max-w-[260px] leading-relaxed">
                          "{p.empowermentQuote}"
                        </p>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2 gap-3">
                          <h3 className="font-sans font-black text-lg text-[#4E3E3D] leading-snug">
                            {p.name}
                          </h3>
                          <span className="text-base font-mono font-black text-[#E05C71] shrink-0">
                            {p.price}
                          </span>
                        </div>

                        <p className="font-sans text-xs text-slate-605 leading-relaxed mb-4">
                          {p.description}
                        </p>

                        <div className="bg-[#FDFBF8] p-3 rounded-2xl border border-slate-100 mb-4">
                          <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-[#FFA07A] block mb-0.5">Diva Healing Benefit:</span>
                          <p className="font-sans text-xs text-[#4E3E3D] font-bold">{p.benefits}</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {/* Credibility Tag */}
                        <div className="text-[10px] font-mono font-black text-[#66B272] bg-[#E4F5E8] border border-[#66B272]/20 p-1.5 rounded-full text-center">
                          🩺 Specialist reference: {p.citation}
                        </div>

                        {/* Buy buttons */}
                        <div className="flex gap-2">
                          <button
                            id={`add_cart_m_${p.id}`}
                            onClick={() => addToCart(p, "M")}
                            className="flex-1 py-3 bg-[#E05C71] hover:bg-[#E05C71]/95 text-white font-sans font-black text-xs rounded-full transition-all shadow-md cursor-pointer text-center uppercase tracking-widest"
                          >
                            Add to Bag
                          </button>
                          <button
                            id={`add_cart_scarf_${p.id}`}
                            onClick={() => addToCart(p, p.category.includes("Headwear") ? "One Size" : "L")}
                            className="px-4 py-3 bg-[#FFECE8] hover:bg-[#FFECE8]/80 text-[#E05C71] font-sans font-black text-xs rounded-full transition-colors cursor-pointer"
                            title="Alternative size option"
                          >
                            {p.category.includes("Headwear") ? "Std" : "L"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Shopping Cart Drawer Column */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-[#E05C71]/15 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E05C71]/10">
              <h3 className="font-sans font-black text-[#4E3E3D] text-lg flex items-center gap-2">
                <ShoppingBag className="text-[#E05C71]" size={18} />
                <span>My Style Bag 🛍️</span>
              </h3>
              <span className="px-2.5 py-0.5 bg-[#FFECE8] text-[#E05C71] font-mono text-xs font-black rounded-full">
                {cart.length}
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-8 text-center flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-[#FFECE8] rounded-full flex items-center justify-center text-[#E05C71] mb-2 shadow-inner">
                  <ShoppingBag size={20} />
                </div>
                <p className="font-sans text-xs text-slate-400 italic">Bag is currently empty.</p>
                <p className="font-sans text-[11px] text-slate-500 max-w-[160px] mt-1 text-center font-medium leading-relaxed">Select items on the left to accessorize your hope and shine!</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="max-h-[300px] overflow-y-auto space-y-3 pr-1">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="bg-[#FDFBF8] border border-slate-100 rounded-2xl p-3 flex items-start justify-between gap-2 animate-fade-in"
                    >
                      <div className="min-w-0">
                        <h4 className="font-sans font-bold text-xs text-[#4E3E3D] truncate" title={item.product.name}>
                          {item.product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] bg-white text-[#E05C71] border border-[#E05C71]/15 px-2 py-0.5 rounded-full font-bold">{item.size}</span>
                          <span className="text-[10px] text-slate-400 font-mono">Qty: {item.qty}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#E05C71] block mt-1">
                          {item.product.price}
                        </span>
                      </div>
                      <button
                        id={`remove_cart_${item.product.id}_${item.size}`}
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="text-slate-400 hover:text-[#E05C71] p-1.5 cursor-pointer transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-base">
                    <span className="font-sans text-slate-500 font-bold">Subtotal:</span>
                    <span className="font-sans font-black text-[#FFA07A] font-mono">
                      ${calculateSubtotal().toFixed(2)} SGD
                    </span>
                  </div>

                  <button
                    id="checkout_cart"
                    onClick={handleCheckout}
                    className="w-full py-3.5 bg-[#E05C71] hover:bg-[#E05C71]/90 text-white font-sans font-black text-xs rounded-full shadow-md transition-all cursor-pointer text-center uppercase tracking-widest"
                  >
                    Reserve Style Grants 🌸
                  </button>
                  <p className="text-[9px] text-[#FFA07A] font-sans font-bold text-center leading-normal italic">
                    All Reserved Products will be prepared & sponsored under BCF Singapore Outpatient Aid.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Checkout success notification with light green hope theme */}
          {showCheckoutSuccess && (
            <div className="bg-[#E4F5E8] border border-[#66B272]/30 rounded-3xl p-5 text-center shadow-sm animate-fade-in">
              <span className="text-2xl">🌱</span>
              <h4 className="font-sans font-black text-sm text-[#66B272] mt-2">Style Grant Reserved! ✨</h4>
              <p className="font-sans text-xs text-slate-700 mt-1.5 leading-relaxed">
                Your selected items have been logged with BCF Styling Dept. Subsidies can be claimed at your upcoming post-clinic appointments. Stand proud!
              </p>
              <button
                id="checkout_dismiss"
                onClick={() => setShowCheckoutSuccess(false)}
                className="mt-3 px-6 py-2 bg-[#66B272] hover:bg-[#66B272]/90 text-white font-sans text-xs font-black rounded-full cursor-pointer transition-colors uppercase tracking-wider shadow-sm"
              >
                Super Awesome!
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
