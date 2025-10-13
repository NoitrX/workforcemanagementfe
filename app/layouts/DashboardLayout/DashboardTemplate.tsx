import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import { LuLayoutDashboard } from "react-icons/lu";
import { RiMenu2Fill } from "react-icons/ri";
import { Link, Outlet, useNavigate } from "react-router";
import Navbar from "~/components/Navbar";
import Sidebar from "~/components/Sidebar";
import { useAuth } from "~/context/AuthContext";

// Checking The Window Size
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
      });
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};

export default function DashboardTemplate() {
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const { logout } = useAuth();
  const [isOpen, setIsOpen] = useState(!isMobile);
  const setToggleOpen = () => {
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };

  const handleLogout = () => {
    logout();
  };

  useEffect(() => {
    if (width >= 768) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [width]);

  return (
    <div className="bg-gray-50 min-h-screen flex">
      {/* Sidebar */}
      <Sidebar isMobile={isMobile} isOpen={isOpen} setToggleOpen={setToggleOpen} />
      {/* End Sidebar */}
      {/* Main Content */}
      <main className={`flex-1 transition-all duration-200`}>
        {/* Navbar */}
        <Navbar onMenuClick={setToggleOpen} onLogoutClick={handleLogout} />
        {/* End Navbar */}
        <div className="main-content p-6">
              <Outlet/>
        </div>
        {/* Main Content */}
      </main>
    </div>
  );
}
