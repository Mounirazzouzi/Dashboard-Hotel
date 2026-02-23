import React from "react";
import CardDash from "../composon/CardDash";
import TableDash from "../composon/TableDash";

function Dashboard() {
  const data = [
    {
      tile: "Total Revenue",
      icon_1:
        "fa-solid fa-dollar  bg-[#fdf8e6] px-5 py-6 rounded-md text-[#e09f3d] ",
      icon_2: (
        <div className="px-4 py-1 h-8 text-center text-[#026502e6] rounded-[20px] bg-[#bffabf9e]">
          <i class="fa-solid fa-arrow-trend-up text-[0.7em]"></i> 12%
        </div>
      ),
      colo1: "text-gray-500",
      nubr: "$124,500",
      dis: "this month",
    },
  
    {
      tile: "Occupancy Rate",
      icon_1:
        "fa fa-bed  bg-[#fdf8e6] px-5 py-6 rounded-md text-[#e09f3d] ",
      icon_2: (
        <div className="px-4 py-1 h-8 text-center text-[#026502e6] rounded-[20px] bg-[#bffabf9e]">
          <i class="fa-solid fa-arrow-trend-up text-[0.7em]"></i> 5%
        </div>
      ),
      
      colo1: "text-gray-500",
      nubr: "85%",
      dis: "avg. daily",
      div:(<div className="w-full bg-gray-200 rounded-full h-2">
        <div className="bg-[#e09f3d] h-2 rounded-full" style={{ width: "85%" }}></div>
      </div>)
    },
    {
      tile: "New Bookings",
      icon_1:
        "fa-solid fa-bookmark  bg-[#fdf8e6] px-5 py-6 rounded-md text-[#e09f3d] ",
      icon_2: (
        <div className="px-4 py-1 h-8 text-center text-[#024065f2] rounded-[20px] bg-[#bfd5fa9e]">
          <p>New</p>
        </div>
      ),
      
      colo1: "text-gray-500",
      nubr: "45",
      dis: "last 24h",
    },
    
  ];

  return (
    <div className="p-4 w-full h-screen overflow-y-auto">
      <div className="flex w-full py-6 justify-between items-center">
        <div className="">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500">Welcome back, Admin!</p>
        </div>
        
        <div className="flex items-center gap-4">
          <i class="fa-solid fa-bell bg-[#fff] p-3 rounded-full text-gray-300 hover:text-[#fbcc3f] transition-colors duration-300 shadow-sm"></i>
          <button className="bg-[#fbcc3f] text-white px-5 py-3 rounded-lg hover:bg-[#e09f3d] transition-colors duration-300 font-medium shadow-[0_4px_4px_0_rgba(251,204,63,0.3)]">+ New Booking</button>
        </div>
      </div>

      <div className="flex justify-between w-full">
        {data.map((item, index) => (
          <CardDash key={index} {...item} />
        ))}
      </div>
      <TableDash />
    </div>
  );
}

export default Dashboard;
