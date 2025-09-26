import React from "react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=2070&q=80')"
        }}
      />
      
      {/* Navigation Arrows */}
      <button className="absolute left-8 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10">
        <ChevronLeft className="w-12 h-12" />
      </button>
      <button className="absolute right-8 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10">
        <ChevronRight className="w-12 h-12" />
      </button>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center space-y-8 px-4 max-w-4xl">
          <div className="space-y-4">
            <h2 className="text-gray-300 text-lg tracking-wider uppercase">
              COINS-BOOSTING-LEVELING MARKET
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              <span className="block">CHEAPEST, FASTEST, SAFEST</span>
              <span className="block">AND MOST RELIABLE</span>
            </h1>
          </div>
          
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 transform hover:scale-105">
            SHOP →
          </Button>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default HeroSection;