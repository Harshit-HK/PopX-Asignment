import React from "react";

const MobileLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-[375px] min-h-screen bg-[#f7f8f9] border border-gray-200">
        {children}
      </div>
    </div>
  );
};

export default MobileLayout;