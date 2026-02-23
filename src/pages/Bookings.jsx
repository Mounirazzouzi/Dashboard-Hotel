import React from 'react'
import TableDash from '../composon/TableDash'

function Bookings() {
  return (
    <div className='p-4 w-full h-screen overflow-y-auto'>
      <TableDash nubrpage={7}/>
    </div>
  )
}

export default Bookings