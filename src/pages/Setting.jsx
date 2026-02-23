import React from 'react'

function Setting() {
  return (
    <div className='p-4 w-full h-screen overflow-y-auto'>
        <h1 className="text-2xl font-bold">Setting</h1>
        <p className="text-gray-500">Manage you hotel settings</p>
        <div className="mt-6 ">
            <div className="bg-[#fff] shadow-md rounded-lg p-4">
                <h2 className="text-lg font-semibold mb-4">General Settings</h2>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <label className="w-full md:w-1/4 text-gray-700">Hotel Name</label>
                        <input type="text" className="w-full md:w-3/4 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#fbcc3f]" placeholder="Enter hotel name"/>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <label className="w-full md:w-1/4 text-gray-700">Location</label>
                        <input type="text" className="w-full md:w-3/4 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#fbcc3f]" placeholder="Enter hotel location"/>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <label className="w-full md:w-1/4 text-gray-700">Contact Email</label>
                        <input type="email" className="w-full md:w-3/4 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#fbcc3f]" placeholder="Enter contact email"/>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <label className="w-full md:w-1/4 text-gray-700">Phone Number</label>
                        <input type="tel" className="w-full md:w-3/4 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#fbcc3f]" placeholder="Enter phone number"/>
                    </div>
                    <button className="self-end bg-[#fbcc3f] text-white px-6 py-2 rounded-lg hover:bg-[#e6b233] transition-colors duration-300">Save Changes</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Setting