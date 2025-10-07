import React from "react";
import { Outlet } from "react-router";

export default function DashboardTemplate() {
  return (
    <div>
      <h1>Dashboard Layout</h1>
     
      <div>
        <Outlet />
      </div>
    </div>
  );
}
