// AppHeaderSimple.tsx
import React from "react";
import DocumentBreadcrumb from "../components/common/DocumentBreadcrumb";
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";
import NotificationDropdown from "../components/header/NotificationDropdown";
import UserDropdown from "../components/header/UserDropdown";
import { useLocation } from "react-router";

const AppHeaderSimple: React.FC = () => {
    const location = useLocation();
     // Remove leading slash, split path into segments, and decode them
   // Remove leading slash, split path into segments, and decode them
    const breadcrumbPath = location.pathname
        .split("/")
        .filter(Boolean)
        .map(segment => decodeURIComponent(segment));
  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-99999 dark:border-gray-800 dark:bg-gray-900 lg:border-b">
      <div className="flex flex-col items-center justify-between grow lg:flex-row lg:px-6">
        <div className="flex items-center justify-between w-full gap-2 px-3 py-3 border-b border-gray-200 dark:border-gray-800 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <DocumentBreadcrumb
            path={breadcrumbPath}
          />
        </div>
        <div className="flex items-center justify-between w-full gap-4 px-5 py-4 lg:flex shadow-theme-md lg:justify-end lg:px-0 lg:shadow-none">
          <div className="flex items-center gap-2 2xsm:gap-3">
            <ThemeToggleButton />
            <NotificationDropdown />
          </div>
          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export default AppHeaderSimple;
