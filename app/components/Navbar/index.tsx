import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/react'
import React from 'react'
import { RiMenu2Fill } from 'react-icons/ri'
import type { NavbarInterface } from '~/interfaces/NavbarInterface'

export default function Navbar({onMenuClick, onLogoutClick} : NavbarInterface) {
  return (
      <div className="w-full shadow-xs border-b-1 bg-white border-gray-400/30 p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <RiMenu2Fill
              onClick={onMenuClick}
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
                <DropdownItem key="new">Profile</DropdownItem>
                <DropdownItem onClick={onLogoutClick} key="copy">
                  Logout
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
  )
}
