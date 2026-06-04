import React, { useState } from 'react';
import {
  Flame,
  Coffee,
  IceCream,
  Sparkles,
  Utensils,
  ShoppingBag,
  Search,
  Info,
  ChevronRight,
  Camera,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const menuData = {
  "Meal": [
    { name: "Shakam Datshi", price: 270, tags: ["Spicy", "Local"] },
    { name: "Sikam Datshi", price: 270, tags: ["Spicy", "Local"] },
    { name: "Shakam Paa", price: 270, tags: ["Local"] },
    { name: "Sikam Paa", price: 270, tags: ["Local"] },
    { name: "Pork Paa", price: 270, tags: ["Local"] },
    { name: "Gyep Paa", price: 260, tags: ["Local"] },
    { name: "Chicken Curry", price: 260, tags: [] },
    { name: "Chicken Chilli", price: 240, tags: ["Spicy"] },
    { name: "Pork Curry", price: 270, tags: [] },
    { name: "Pork Chilli", price: 260, tags: ["Spicy"] },
    { name: "Fish Curry", price: 250, tags: [] },
    { name: "Sag Datshi", price: 200, tags: ["Veg", "Local"] },
    { name: "Ema Datshi", price: 200, tags: ["Spicy", "Veg", "Local"] },
    { name: "Kewa Datshi", price: 200, tags: ["Veg", "Local"] },
    { name: "Mushroom Datshi", price: 200, tags: ["Veg", "Local"] }
  ],
  "Fast Food": [
    { name: "Bathub (Beef/Chicken/Pork)", price: 160, tags: ["Non-Veg"] },
    { name: "Bathub (Veg)", price: 140, tags: ["Veg"] },
    { name: "Thukpa (Beef/Chicken/Pork)", price: 160, tags: ["Non-Veg"] },
    { name: "Thukpa (Veg)", price: 140, tags: ["Veg"] },
    { name: "Chowmein (Beef/Pork/Chicken)", price: 160, tags: ["Non-Veg"] },
    { name: "Chowmein (Veg)", price: 140, tags: ["Veg"] },
    { name: "Roll (Chicken/Beef/Egg/Pork)", price: 160, tags: ["Non-Veg"] },
    { name: "Roll (Veg/Cheese)", price: 170, tags: ["Veg"] },
    { name: "Fried Rice (Beef/Chicken/Pork)", price: 160, tags: ["Non-Veg"] },
    { name: "Fried Rice (Veg)", price: 140, tags: ["Veg"] },
    { name: "Momo (Beef)", price: 90, tags: ["Non-Veg"] },
    { name: "Momo (Veg)", price: 80, tags: ["Veg"] },
    { name: "Fried Momo (Veg)", price: 110, tags: ["Veg"] },
    { name: "Fried Momo (Beef)", price: 120, tags: ["Non-Veg"] }
  ],
  "Shareable": [
    { name: "Drumstick", price: 100, tags: [] },
    { name: "Sausage", price: 50, tags: [] },
    { name: "Spicy Chicken", price: 220, tags: ["Spicy"] },
    { name: "French Fries", price: 110, tags: ["Veg"] },
    { name: "Crispy Chilli Potato", price: 130, tags: ["Spicy", "Veg"] },
    { name: "Spicy Drumstick", price: 120, tags: ["Spicy"] },
    { name: "Spiral Potato", price: 40, tags: ["Veg"] },
    { name: "Cheese Burger", price: 170, tags: ["Veg"] },
    { name: "Chicken Burger", price: 230, tags: ["Non-Veg"] },
    { name: "Burger Combo (Veg)", price: 310, tags: ["Veg"] },
    { name: "Burger Combo (Non-Veg)", price: 350, tags: ["Non-Veg"] }
  ],
  "Hot Drinks": [
    { name: "Tea", price: 50, tags: ["Hot"] },
    { name: "Suja", price: 60, tags: ["Hot", "Local"] },
    { name: "Black Tea", price: 30, tags: ["Hot"] },
    { name: "Masala Tea", price: 70, tags: ["Hot"] },
    { name: "Black Coffee", price: 40, tags: ["Hot"] },
    { name: "Lemon Tea", price: 50, tags: ["Hot"] },
    { name: "Lemon Honey Tea", price: 80, tags: ["Hot"] },
    { name: "Ginger Tea", price: 60, tags: ["Hot"] },
    { name: "Ginger Honey Tea", price: 90, tags: ["Hot"] }
  ],
  "Cold Drinks": [
    { name: "Chocolate Shake", price: 100, tags: ["Cold"] },
    { name: "Strawberry Shake", price: 100, tags: ["Cold"] },
    { name: "Vanilla Shake", price: 100, tags: ["Cold"] },
    { name: "Iced Coke", price: 80, tags: ["Cold"] },
    { name: "Iced Sprite", price: 80, tags: ["Cold"] },
    { name: "Lassi", price: 100, tags: ["Cold"] },
    { name: "Iced Coffee", price: 120, tags: ["Cold"] },
    { name: "Lemonade", price: 100, tags: ["Cold"] }
  ],
  "Bubble Tea": [
    { name: "Milk Tea Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Strawberry Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Chocolate Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Blue-Berry Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Watermelon Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Vanilla Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Oreo-Shake Boba", price: 170, tags: ["Boba", "Cold"] },
    { name: "Mango Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Kiwi Boba", price: 150, tags: ["Boba", "Cold"] },
    { name: "Orange Boba Tea", price: 150, tags: ["Boba", "Cold"] },
    { name: "Caramel Boba Tea", price: 150, tags: ["Boba", "Cold"] }
  ]
};

const categoryIcons = {
  "Meal": <Utensils className="w-5 h-5"/>,
  "Fast Food": <Flame className="w-5 h-5"/>,
  "Shareable": <ShoppingBag className="w-5 h-5"/>,
  "Hot Drinks": <Coffee className="w-5 h-5"/>,
  "Cold Drinks": <IceCream className="w-5 h-5"/>,
  "Bubble Tea": <Sparkles className="w-5 h-5"/>
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Meal");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedItem, setExpandedItem] = useState(null);

  const getTagColor = (tag) => {
    switch(tag) {
      case 'Veg': return 'bg-green-100 text-green-800 border-green-200';
      case 'Spicy': return 'bg-red-100 text-red-800 border-red-200';
      case 'Local': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Boba': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const toggleExpand = (itemName) => {
    setExpandedItem(prev => prev === itemName ? null : itemName);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-12 font-sans selection:bg-amber-200">

      <header className="sticky top-0 z-50 bg-black text-white px-4 py-4 shadow-md backdrop-blur-md bg-opacity-95">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-black tracking-wider text-amber-400 uppercase">Step In Cafe</h1>
          <p className="text-xs text-gray-400 font-medium tracking-tight mt-0.5">Multi Cuisine Restaurant • Paro, Bhutan</p>

          <div className="relative mt-3">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"/>
            <input
              type="text"
              placeholder="Search dishes, drinks, boba..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 text-white pl-9 pr-4 py-2 rounded-full text-sm border border-neutral-800 focus:outline-none focus:border-amber-400 transition-all placeholder:text-gray-500"
            />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 mt-4">
        {/* Category pills */}
        {!searchQuery && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 pt-1 -mx-4 px-4 sticky top-[116px] z-40 bg-gray-50">
            {Object.keys(menuData).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all border shadow-sm ${
                  activeCategory === category
                    ? 'bg-amber-400 text-black border-amber-400 scale-105'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {categoryIcons[category]}
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Menu items */}
        <div className="mt-4 space-y-3">
          {Object.entries(menuData).map(([category, items]) => {
            if (!searchQuery && category !== activeCategory) return null;

            const filteredItems = items.filter(item =>
              item.name.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={category} className="animate-fadeIn">
                {searchQuery && (
                  <h2 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2 mt-4 flex items-center gap-1">
                    {categoryIcons[category]} {category}
                  </h2>
                )}

                <div className="space-y-2">
                  {filteredItems.map((item, idx) => {
                    const isExpanded = expandedItem === item.name;
                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-200"
                      >
                        <div
                          onClick={() => toggleExpand(item.name)}
                          className="p-3.5 flex justify-between items-center active:bg-gray-50 cursor-pointer"
                        >
                          <div className="flex-1 pr-4">
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-gray-900 text-base leading-tight">{item.name}</h3>
                              <Camera className="w-3.5 h-3.5 text-gray-400"/>
                            </div>
                            {item.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {item.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md border tracking-wide uppercase ${getTagColor(tag)}`}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="text-right flex items-center gap-0.5 bg-neutral-900 text-amber-400 px-3 py-1.5 rounded-xl font-black text-sm shadow-sm whitespace-nowrap">
                              <span className="text-xs font-medium text-amber-400/80">Nu.</span>
                              {item.price}
                            </div>
                            <div className="text-gray-400">
                              {isExpanded ? <ChevronUp className="w-4 h-4"/> : <ChevronDown className="w-4 h-4"/>}
                            </div>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="px-3.5 pb-3.5 pt-0 border-t border-dashed border-gray-100 animate-slideDown">
                            <div className="w-full h-40 bg-neutral-100 rounded-xl flex flex-col items-center justify-center border border-gray-200 text-gray-400 gap-1.5">
                              <Camera className="w-8 h-8 stroke-[1.5]"/>
                              <span className="text-xs font-medium tracking-wide">Photo coming soon!</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Packing charge note */}
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start">
          <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"/>
          <div className="text-xs text-amber-900 font-medium space-y-1">
            <p>A packing charge of <strong>Nu. 10</strong> is levied for each container used for takeaway orders.</p>
          </div>
        </div>

        {/* Call to order */}
        <div className="mt-6">
          <a
            href="tel:17770209"
            className="w-full bg-black hover:bg-neutral-900 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-between shadow-lg transition-transform active:scale-[0.98]"
          >
            <span className="flex items-center gap-2 text-sm tracking-wide">
              ☎️ Call to Place Order
            </span>
            <span className="bg-amber-400 text-black px-2.5 py-1 rounded-lg text-xs font-black tracking-wider flex items-center gap-0.5">
              17770209 <ChevronRight className="w-3.5 h-3.5 stroke-[3]"/>
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
