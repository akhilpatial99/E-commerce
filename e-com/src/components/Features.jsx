import React from "react";
import { FaTruck, FaLock, FaSyncAlt, FaClock } from "react-icons/fa";

const features = [
  { icon: FaTruck, text: "Free Shipping", subtext: "On orders over $100" },
  { icon: FaLock, text: "Secure Payment", subtext: "100% protected payments" },
  { icon: FaSyncAlt, text: "Easy Returns", subtext: "30-day return policy" },
  { icon: FaClock, text: "24/7 Support", subtext: "Dedicated customer service" },
];

const Features = () => {
  return (
    <div className="bg-gray-300 py-10 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-x-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex items-center justify-center sm:justify-start text-center sm:text-left hover:scale-105 transition-transform duration-300"
              >
                <Icon className="text-4xl text-red-500" />
                <div className="ml-4">
                  <p className="text-lg font-semibold text-gray-900">
                    {feature.text}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {feature.subtext}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Features;
