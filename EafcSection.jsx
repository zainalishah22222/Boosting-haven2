import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const EafcSection = () => {
  return (
    <section className="bg-black py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* EAFC Card */}
          <div className="relative">
            <Card className="bg-gradient-to-br from-green-900/20 to-blue-900/20 border-green-500/30 overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1993&q=80"
                    alt="EA FC 26"
                    className="w-24 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <div className="text-white font-bold text-2xl mb-1">EA FC26</div>
                    <div className="text-green-400 text-xl font-semibold">
                      EAFC 26 Coins & Boosting
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-300 text-lg leading-relaxed">
                  The most exciting football game. Why not getting the most exciting FC26 rewards?
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-white">24/7 Live Chat Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-white">Direct Contact With Your Pro Player</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-white">Free Livestreaming of Your Games</span>
                  </div>
                </div>

                <Button className="w-full mt-8 bg-red-600 hover:bg-red-700 text-white py-3 text-lg font-semibold">
                  SHOP EAFC 26
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Features List */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-red-500 text-xl font-bold mb-2">
                  24/7 Live Chat Support
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  We're the only EAFC boosting and coin site with round-the-clock live support. 
                  No bots, no delays — real people ready to help you anytime.
                </p>
              </div>

              <div>
                <h3 className="text-red-500 text-xl font-bold mb-2">
                  Direct Contact With Your Pro Player
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  The only website that has a system where you will be directly in touch with your pro player. 
                  Unlike other websites, we connect you directly with the pro player handling your account.
                </p>
              </div>

              <div>
                <h3 className="text-red-500 text-xl font-bold mb-2">
                  Free Livestreaming of Your Games
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Boosting Haven is the only site that offers free livestreaming so you can watch your booster 
                  play live — safe, transparent, and entertaining.
                </p>
              </div>

              <div>
                <h3 className="text-red-500 text-xl font-bold mb-2">
                  World-Class Pro Players
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Your account is in the hands of champions: Top 4 in the world ranked player, 
                  multiple Top 8 players, and dozens of Top 50 ranked pros.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EafcSection;