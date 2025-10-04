import React, { useState } from "react";

interface ActionItem {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
}

interface AdvancedPageBreadcrumbProps {
  pageTitle: string;
  pageStatus?: string;
  statusColor?: string;
  mainActions: ActionItem[];
  extraActions?: ActionItem[];
}

const AdvancedPageBreadcrumb: React.FC<AdvancedPageBreadcrumbProps> = ({
  pageTitle,
  pageStatus,
  statusColor,
  mainActions,
  extraActions = [],
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      {/* Title and status */}
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          {pageTitle}
        </h2>
        {pageStatus && (
          <span
            className={`px-2 py-0.5 text-xs font-medium rounded-full ${
              statusColor ??
              "text-gray-700 bg-gray-100 dark:bg-gray-700/30 dark:text-gray-300"
            }`}
          >
            {pageStatus}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 items-center">
          {extraActions.length > 0 && (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 rounded border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              ⋯ More
            </button>

            {dropdownOpen && (
              <div className="absolute mt-2 right-0 z-10 w-44 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded shadow-md">
                {extraActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDropdownOpen(false);
                      action.onClick();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800"
                  >
                    {action.icon && (
                      <span className="inline-flex items-center gap-2">
                        {action.icon}
                        {action.label}
                      </span>
                    )}
                    {!action.icon && action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        {mainActions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className="flex items-center gap-1 rounded border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdvancedPageBreadcrumb;
