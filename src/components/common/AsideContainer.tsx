import React from "react";

interface AsideContainerProps {
  children: React.ReactNode;
}

const AsideContainer: React.FC<AsideContainerProps> = ({ children }) => {
  return (
    <aside className="w-64 pr-6 border-r border-gray-200 dark:border-gray-700 text-sm">
      {children}
    </aside>
  );
};

export default AsideContainer;
