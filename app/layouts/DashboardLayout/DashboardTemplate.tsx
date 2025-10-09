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
import { Link, Outlet } from "react-router";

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

  const [isOpen, setIsOpen] = useState(!isMobile);
  const setToggleOpen = () => {
    setIsOpen((prevIsOpen) => !prevIsOpen);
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
      <div
        className={`${isMobile ? "fixed" : "relative"}
          ${isMobile && isOpen ? "translate-x-0" : ""}
          ${isMobile && !isOpen ? "-translate-x-full" : ""}
          ${!isMobile && isOpen ? "w-[280px]" : ""}
          ${!isMobile && !isOpen ? "w-[100px]" : ""}
          ${isMobile ? "w-[280px]" : ""}
          bg-white p-8 overflow-hidden z-[7] top-0 h-screen transition-all duration-200 border-r-1 border-gray-300/50`}
      >
        <div className="w-full flex items-center gap-8 logo">
          <img
            className="w-3/4"
            src="../../../public/assets/images/logo-light.svg"
            alt=""
          />

          {isMobile && (
            <div>
              <RiMenu2Fill
                onClick={setToggleOpen}
                className="text-base cursor-pointer"
              />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 py-12">
          <h5 className="text-gray-500 text-sm font-semibold">MAIN</h5>
          <div className={`w-full py-2 flex flex-col gap-6`}>
            <Link to={"#"} className="flex items-center gap-3 mt-3">
              <LuLayoutDashboard className="text-cyan-500" />
              {(isMobile || isOpen) && (
                <span className={`font-semibold text-cyan-500`}>Dashboard</span>
              )}
            </Link>

            <Link to={"#"} className="flex items-center gap-3 mt-3">
              <FaUsers className="text-gray-500" />
              {(isMobile || isOpen) && (
                <span className={`font-semibold text-gray-500`}>Users</span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* End Sidebar */}

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-200`}>
        {/* Navbar */}
        <div className="w-full shadow-xs border-b-1 bg-white border-gray-400/30 p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <RiMenu2Fill
              onClick={setToggleOpen}
              className="text-base cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-3 cursor-pointer">
            <Dropdown>
              <DropdownTrigger>
                <Avatar
                  isBordered
                  src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Static Actions">
                <DropdownItem key="new">New file</DropdownItem>
                <DropdownItem key="copy">Copy link</DropdownItem>
                <DropdownItem key="edit">Edit file</DropdownItem>
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  Delete file
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
        {/* End Navbar */}

        {/* Main Content */}
      </main>
    </div>
  );
}
