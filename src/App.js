import React from 'react'
import Navbar from "./composon/Navbar";
import { Routes ,Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Bookings from './pages/Bookings';
import ManageRooms from './pages/ManageRooms';
import Setting from './pages/Setting';
function App() {
  return (
    <div className='flex'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/bookings' element={<Bookings/>}/>
        <Route path='/manage-rooms' element={<ManageRooms/>}/>
        <Route path='/setting' element={<Setting/>}/>
      </Routes>
    </div>
  )
}

export default App