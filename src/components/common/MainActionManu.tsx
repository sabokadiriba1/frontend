// components/common/ActionRowWithDropdown.tsx
import React, { useState } from "react";
interface ActionItem {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
}

interface ActionRowProps {
  mainActions: ActionItem[];
  extraActions?: ActionItem[];
}

const MainActionManu: React.FC<ActionRowProps> = ({
  mainActions,
  extraActions = [],
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-wrap gap-2 p-2 border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700 items-center">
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

      {extraActions.length > 0 && (
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1 rounded border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
          >
            ...
            More
          </button>
          {open && (
            <div className="absolute mt-2 z-10 w-44 right-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded shadow-md">
              {extraActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setOpen(false);
                    action.onClick();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MainActionManu;
