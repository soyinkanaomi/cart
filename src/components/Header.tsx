
import React from "react";

interface Props {
  cartCount: number;
}

const Header: React.FC<Props> = ({ cartCount }) => {
  return (
    <header className="flex justify-between items-center px-6 py-4 shadow bg-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-700">MyShop</h1>
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
          {cartCount}
        </div>
      </div>
    </header>
  );
};

export default Header;
