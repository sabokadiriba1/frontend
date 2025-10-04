// components/DetailLayout.tsx
import React from "react";
import AppHeader from "./AppHeader";
import { Outlet } from "react-router";
import AppHeaderSimple from "./AppHeaderSimple";

const DetailLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top App Bar */}
      <AppHeaderSimple />

      {/* Main Content */}
      <main className="p-4 md:p-6 w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default DetailLayout;
