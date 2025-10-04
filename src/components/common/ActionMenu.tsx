import { useState, useRef, useEffect } from "react";

const ActionMenu = ({
  id,
  onEdit,
  onDelete,
}: {
  id: number;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="text-xl hover:text-brand-600 dark:hover:text-brand-400"
      >
        &#x22EE;
      </button>
      {open && (
        <div className="absolute  z-50  w-36 rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5">
          <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
            <li>
              <button
                onClick={() => {
                  onEdit(id);
                  setOpen(false);
                }}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Edit
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onDelete(id);
                  setOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Delete
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ActionMenu;
