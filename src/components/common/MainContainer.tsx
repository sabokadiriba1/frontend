import React from "react";

interface MainContainerProps {
  children: React.ReactNode;
  className: string;
}

const MainContainer: React.FC<MainContainerProps> = ({ children, className }) => {
  return (
    <main
      className={`flex-1 m-0.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-6 ml-0 md:ml-6 max-w-full  ${className}`}
    >
      {children}
    </main>
  );
};


export default MainContainer;
