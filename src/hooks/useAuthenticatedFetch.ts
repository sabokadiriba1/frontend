// hooks/useAuthenticatedFetch.ts
import { useState } from "react";
import { toast } from "react-toastify";

export function useAuthenticatedFetch<TResponse = any>() {
  const [isLoading, setIsLoading] = useState(false);

  const get = async (url: string): Promise<TResponse | null> => {
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found");

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("GET request failed");

      const result = await response.json();
      return result as TResponse;
    } catch (err: any) {
      toast.error(err.message || "GET error");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const post = async <TRequest>(url: string, data: TRequest, successMessage = "Saved successfully"): Promise<TResponse | null> => {
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found");

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("POST request failed");

      const result = await response.json();
      toast.success(successMessage);
      return result as TResponse;
    } catch (err: any) {
      toast.error(err.message || "POST error");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const del = async (url: string, successMessage = "Deleted successfully"): Promise<boolean> => {
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found");

      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("DELETE request failed");

      toast.success(successMessage);
      return true;
    } catch (err: any) {
      toast.error(err.message || "DELETE error");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    get,
    post,
    del,
    isLoading,
  };
}
