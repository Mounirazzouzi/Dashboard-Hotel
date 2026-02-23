import React, { useState } from "react";
import { APIUsers } from "../api/APIUsers";
import TdTable from "./TdTable";

function TableDash({nubrpage}) {

  const book = ["All Status", "Confirmed", "Pending", "Cancelled"];

  const [currentPage, setCurrentPage] = useState(1);

  // عدد العناصر في كل صفحة
  const itemsPerPage = nubrpage || 5;

  // total pages
  const totalPages = Math.ceil(APIUsers.length / itemsPerPage);

  // pages array
  const pages = [...Array(totalPages).keys()].map(i => i + 1);

  // البيانات المعروضة
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const currentData = APIUsers.slice(start, end);

  return (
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
              <line x1="4" y1="6" x2="20" y2="6"/>
              <line x1="7" y1="12" x2="17" y2="12"/>
              <line x1="10" y1="18" x2="14" y2="18"/>
            </svg>

            Filter

          </button>

        </div>

      </div>


      {/* table */}
      <table className="w-full">

        <thead>
          <tr className="bg-gray-100 text-gray-500">
            <th className="w-1/12 py-4">checkbox</th>
            <th className="w-1/6">Booking Info</th>
            <th className="w-1/6">Room Type</th>
            <th className="w-1/6">Check-In / Out</th>
            <th className="w-1/6">Amount</th>
            <th className="w-1/6">Status</th>
            <th className="w-1/6">Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentData.map((item, index) => (
            <tr
              key={index}
              className="text-center border-b border-gray-300 hover:bg-[#fdf8ea]"
            >
              <TdTable {...item} />
            </tr>
          ))}
        </tbody>

      </table>


      {/* footer */}
      <div className="flex justify-between items-center p-4">

        <p className="text-gray-500">
          Showing {start + 1}-{Math.min(end, APIUsers.length)} of {APIUsers.length}
        </p>


        {/* pagination */}
        <div className="flex border rounded-xl overflow-hidden shadow-sm">

          {/* prev */}
          <button
            onClick={() =>
              setCurrentPage(prev => prev > 1 ? prev - 1 : prev)
            }
            className="px-4 py-2 bg-white hover:bg-stone-100 border-r"
          >
            ‹
          </button>


          {/* numbers */}
          {pages.map(page => (

            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-5 py-2 border-r transition
              ${
                currentPage === page
                ? "bg-[#e8ba30] text-white"
                : "bg-white hover:bg-stone-100"
              }`}
            >
              {page}
            </button>

          ))}


          {/* next */}
          <button
            onClick={() =>
              setCurrentPage(prev =>
                prev < totalPages ? prev + 1 : prev
              )
            }
            className="px-4 py-2 bg-white hover:bg-stone-100"
          >
            ›
          </button>

        </div>

      </div>

    </div>
  );
}

export default TableDash;