import React from 'react'
import { FaUsers } from 'react-icons/fa'
import { LuLayoutDashboard } from 'react-icons/lu'
import { RiMenu2Fill } from 'react-icons/ri'
import { Link } from 'react-router'
import type { SidebarInterface } from '~/interfaces/SidebarInterface'

export default function Sidebar({isMobile, isOpen, setToggleOpen} : SidebarInterface) {
  return (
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
  )
}
