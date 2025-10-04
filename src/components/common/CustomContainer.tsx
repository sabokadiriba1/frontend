import React from "react";

interface ContainerProps {
  children: React.ReactNode;
}

const CustomContainer: React.FC<ContainerProps> = ({ children }) => {
  return (
  <div className="flex flex-wrap w-full bg-gray-50 dark:bg-gray-900 min-h-screen  text-gray-800 dark:text-gray-100">
  {children}
</div>
  );
};

export default CustomContainer;
