import React from 'react'

function TdTable({Booking_Info,Room_Type,check_in,check_out,amount,status,actions , img}) {
  return (
    <>
    <td className="w-1/12">
        <input type="checkbox" name="" id="" />
    </td>
    <td className="w-1/4 p-4 flex items-center w-full gap-1 ">
    <img className="w-[40px] shadow-sm h-[40px] bg-gray-200 rounded-full" src={img} /> <p>{Booking_Info}</p>

    </td>
    <td className="w-1/6 p-4">{Room_Type}</td>
    <td className="w-1/6 p-4"> <span className="text-gray-500"> In: </span>{check_in} <br /><span className="text-gray-500"> Out: </span>{check_out}</td>
    <td className="w-1/6 p-4">{amount}</td>
    <td className="w-1/6 p-4">{status}</td>
    <td className="w-1/6 p-4">{actions}</td>
    </>
  )
}

export default TdTable