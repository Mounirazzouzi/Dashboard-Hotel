import React, { useState } from "react";
import { ApiRooms, APIUsers } from "../api/APIUsers";
import Form from "../composon/Form";
import TableManR from "../composon/TableManR";

function ManageRooms() {
  const book = ["All Status", "Confirmed", "Pending", "Cancelled"];
  const [displayform,setdisplayform]=useState(false)
   const display =()=>{
    setdisplayform(!displayform)
    }
  return (
    <div className="p-4 w-full h-screen overflow-y-auto">
        <div className="flex w-full py-4 justify-between items-center">
      <h1 className="text-2xl font-bold">Manage Rooms</h1>
      <button className="bg-[#fbcc3f] text-white px-5 py-3 rounded-lg hover:bg-[#e09f3d] transition-colors duration-300 font-medium shadow-[0_4px_4px_0_rgba(251,204,63,0.3)]" onClick={display}> + Add New Room</button>
    </div>
      <Form displayform={displayform}/>

      <div className="bg-[#fff] mt-4 rounded-lg shadow-sm">
        {/* top */}
        <div className="flex justify-between items-center p-4">
          <h2 className="text-lg font-semibold">
            Latest Bookings
            <span className="px-2 py-1 bg-gray-100 rounded-2xl text-sm text-gray-500 ml-2">
              {APIUsers.length} total
            </span>
          </h2>

          <div className="flex items-center gap-3">
            {/* search */}
            <div className="flex items-center bg-gray-100 rounded-lg shadow-sm outline-[#fbcc3f] focus-within:outline-2">
              <label htmlFor="shir">
                <i className="fa-solid fa-magnifying-glass p-3 border-r border-gray-300 text-gray-500"></i>
              </label>
              <input
                type="text"
                id="shir"
                className="caret-[#fbcc3f] outline-none p-3 w-[230px]"
                placeholder="Search guest or booking ID..."
              />
            </div>

            {/* select */}
            <select className="bg-gray-100 rounded-lg shadow-sm p-3 text-gray-500 outline-[#fbcc3f] focus-within:outline-2">
              {book.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>

            {/* filter button */}
            <button className="text-gray-600 shadow-sm outline-[#fbcc3f] focus-within:outline-2 flex p-3 rounded-lg gap-2 hover:bg-gray-100 hover:text-[#fbcc3f] transition">
              {/* SVG */}
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="7" y1="12" x2="17" y2="12" />
                <line x1="10" y1="18" x2="14" y2="18" />
              </svg>
              Filter
            </button>
          </div>
        </div>
      </div>
      {/* table */}
      <table className="w-full">

        <thead>
          <tr className="bg-gray-100 text-gray-500">
            <th className="w-1/6 py-4">Room type</th>
            <th className="w-1/6">Room number / capacity</th>
            <th className="w-1/6">Price</th>
            <th className="w-1/6">Description</th>
            <th className="w-1/6">Status</th>
            <th className="w-1/6">Actions</th>
          </tr>
        </thead>

        <tbody>
          {ApiRooms.map((item, index) => (
            <tr
              key={index}
              className="text-center border-b border-gray-300 hover:bg-[#fdf8ea]"
            >
              <TableManR {...item} />
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default ManageRooms;
