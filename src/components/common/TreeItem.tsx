import React, { useState } from "react";
import { ChevronDownIcon, ChevronLeftIcon,ChevronUpIcon,FolderIcon,PlusIcon } from "../../icons"
import { ChevronRightIcon } from "@heroicons/react/20/solid";


interface TreeItemProps {
  label: string;
  children?: React.ReactNode;
  bold?: boolean;
  actions?: React.ReactNode;
  amount?: string;
}

const TreeItem: React.FC<TreeItemProps> = ({ label, children, bold, actions, amount }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="ml-4">
      <div className="flex items-center justify-between group py-1">
        <div className="flex items-center gap-1 cursor-pointer" onClick={() => setOpen(!open)}>
          {children ? (
            open ? <ChevronDownIcon /> : <ChevronDownIcon  />
          ) : (
            <div className="w-4" />
          )}
          <FolderIcon  className="text-gray-500" />
          <span className={`${bold ? "font-semibold" : ""}`}>{label}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          {amount && <span className="min-w-[80px] text-right">{amount}</span>}
        </div>
      </div>

      {open && children && <div className="ml-4 border-l border-gray-200 dark:border-gray-700 pl-2">{children}</div>}

      {actions && open && <div className="ml-6 mt-1 space-x-2">{actions}</div>}
    </div>
  );
};

export default TreeItem;
