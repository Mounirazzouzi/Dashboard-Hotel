import React, { useState } from 'react'

function TableManR({Room_Type,capacity,description,room_number,price,status , image}) {
   
    const Edit = ()=>{
        alert('Edit room : ' + Room_Type)
    }
    const Delet = ()=>{
        alert('Delete room : ' + Room_Type)
    }
  return (
    <>
    
    <td className="w-1/5 p-4 flex items-center w-full gap-1 ">
    <img className="w-[40px] shadow-sm h-[40px] bg-gray-200 rounded-full" src={image} /> <p>{Room_Type}</p>

    </td>
    <td className="w-1/6 p-4"><span className="text-gray-400 text-sm">Room number</span> {room_number} <br /> <span className="text-gray-400">capacity :</span> {capacity}</td>
    <td className="w-1/6 p-4">$ {price} <span className="text-gray-400 text-sm">/ night</span> </td>
    <td className="w-1/6 p-4"> {description.length > 30 ? description.substring(0, 30) + "..." : description}</td>
    <td className="w-1/6 p-4">{status}</td>
    <td className="w-1/6 p-4"> <button className="text-blue-500 hover:text-blue-700" onClick={Edit}>Edit</button> | <button className="text-red-500 hover:text-red-700" onClick={Delet}>Delete</button></td>
    </>
  )
}

export default TableManR