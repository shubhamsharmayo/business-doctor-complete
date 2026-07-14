import { useUser } from "@clerk/clerk-react";
import MainRoutes from "@/Routes/MainRoutes.js";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import "stream-chat-react/dist/css/v2/index.css";

import "./App.css";
import { useTheme } from "./context/ThemeContext";

export default function App() {
  const { user, isLoaded } = useUser();
  const { theme } = useTheme();

  useEffect(() => {
    let link = null;

    if (theme === "dark") {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/layout.css"; // path to dark CSS file
      document.head.appendChild(link);
    }

    return () => {
      if (link && document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, [theme]);

  console.log(user);

  useEffect(() => {
    if (isLoaded && user) {
      user.reload(); // forces Clerk to fetch latest metadata
    }
  }, [isLoaded, user]);

  return (
    <div className="">
      <MainRoutes />
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}
