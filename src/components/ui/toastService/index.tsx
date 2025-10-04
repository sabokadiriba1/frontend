import { toast } from "react-toastify";
import { CheckCircleIcon, XCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

const showToast = ({ message, variant = "success" }: { message: string; variant?: "success" | "error" | "info" | "warning" }) => {
 
    const iconMap = {
    success: <CheckCircleIcon className="w-5 h-5 text-green-600" />,
    error: <XCircleIcon className="w-5 h-5 text-red-600" />,
    info: <ExclamationCircleIcon className="w-5 h-5 text-blue-600" />,
    warning: <ExclamationCircleIcon className="w-5 h-5 text-yellow-600" />,
  };

  toast(
    <div id="custom-parent" className="flex items-center gap-2 rounded px-4 py-3 shadow bg-white border text-sm">
      {iconMap[variant]}
      <span>{message}</span>
    </div>
  );
};
export default showToast