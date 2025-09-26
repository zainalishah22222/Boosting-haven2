import React, { useState } from "react";
import { ShoppingCart, User } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  const [currency, setCurrency] = useState("USD");

  return (
    <header className="bg-black/95 backdrop-blur-sm border-b border-gray-800/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-white font-bold text-xl tracking-wider">
              <span className="text-red-500">BOOSTING</span>
              <br />
              <span className="text-xs tracking-widest">HAVEN</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-white hover:text-red-500 transition-colors font-medium">
              EA FC 26
            </a>
            <a href="#" className="text-gray-300 hover:text-red-500 transition-colors font-medium">
              EAFC News
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Currency Selector */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent border border-gray-600 text-white px-3 py-1 rounded text-sm focus:outline-none focus:border-red-500"
            >
              <option value="USD" className="bg-gray-900">USD ($)</option>
              <option value="EUR" className="bg-gray-900">EUR (€)</option>
              <option value="GBP" className="bg-gray-900">GBP (£)</option>
            </select>

            {/* Login Button */}
            <Button variant="ghost" className="text-white hover:text-red-500 hover:bg-red-500/10">
              <User className="w-4 h-4 mr-2" />
              Log In
            </Button>

            {/* Cart */}
            <Button variant="ghost" className="text-white hover:text-red-500 hover:bg-red-500/10 relative">
              <ShoppingCart className="w-4 h-4" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;