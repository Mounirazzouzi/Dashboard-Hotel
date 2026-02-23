import React from "react";
import {  NavLink } from "react-router-dom";
import img from '../images/img-1.jpg'

function Navbar() {
  return (
    <div className="bg-[#fff] w-[290px] h-screen relative flex flex-col shadow-[0_4px_4px_rgba(0,0,0,0.1)]">
      {/* nav-top  */}
      <div className="flex w-full items-center gap-4 px-4 py-6 backdrop-blur-[10px] bg-[#fbfbfbd1] absolute top-0 z-5">
        <div className="bg-[#fbcc3f]  p-4 rounded-lg text-white shadow-md">
          <i class="fa-solid fa-bed"></i>
        </div>
        <div className="">
          <h1 className="font-bold text-lg">LuxeStay</h1>
          <p className="text-sm text-gray-500">Admin Portal</p>
        </div>
      </div>
      {/* nav-midem  */}
      <div className="flex flex-col h-[64vh] touch-pan-y overflow-auto top-25 absolute gap-4 p-4 text-gray-500 font-semibold ">
        <h4>Main Menu</h4>
        <NavLink
          to="/"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
          <i class="fa-solid fa-border-all"></i>
          Dashboard
        </NavLink>
        <NavLink
          to="/bookings"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
          <i class="fa-solid fa-calendar"></i>
          All Bookings
        </NavLink>
        <NavLink
          to="/manage-rooms"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
         <i class="fa-solid fa-door-open"></i>
          Manage Rooms
        </NavLink>
        {/* <NavLink
          to="/"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
          <i class="fa-solid fa-users"></i>
          Guest
        </NavLink>
        <NavLink
          to="/"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
          <i className="fa-solid fa-dollar-sign"></i>
          Pricing Settings
        </NavLink> */}
        {/* <NavLink
          to="/"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
         <i class="fa-solid fa-chart-simple"></i>
          Reports
        </NavLink> */}
        <NavLink
          to="/setting"
          className="ac flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-[#fbcc3f] hover:text-white transition-colors duration-300 "
        >
          <i className="fa-solid fa-sun"></i>
          Setting
        </NavLink>
      </div>
      {/* nav-button  */}
      <div className="w-full h-20 absolute bottom-0 z-5 backdrop-blur-[10px] bg-[#fbfbfbd1] shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] p-4">
        <div className="flex w-full gap-2 items-center p-2 bg-gray-200 rounded-lg">
          <img src={img} className="w-[50px] h-[50px] rounded-full" />
          <div className="">
            <h2>Admin</h2>
            <p className="text-gray-500 text-sm">Hotel Manager</p>
          </div>
          <i className="fa-solid fa-right-to-bracket text-gray-500"></i>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
