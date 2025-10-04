import React from "react";

interface AsideContainerProps {
  children: React.ReactNode;
}

const LeftAsideContainer: React.FC<AsideContainerProps> = ({ children }) => {
  return (
    <aside className="w-90  border-gray-200 dark:border-gray-700 text-sm">
      {children}
    </aside>
  );
};


export default LeftAsideContainer