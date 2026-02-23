import img from '../images/img-1.jpg';
import ah from '../images/ah.jpg'
import sa from '../images/sa.jpg';

import room1 from '../images/room1.webp'
import room2 from '../images/room2.jpg'
import room3 from '../images/room3.webp'
import room4 from '../images/room4.jpg'
import room5 from '../images/room5_1.png'
import room6 from '../images/room5_2.png'



export const ApiRooms = [
    {
      id: 1,
      room_number:'12',
      Room_Type: "Deluxe Room",
      description:'A serene escape featuring a private terrace overlooking our manicured gardens.',
      price: 120,capacity:3,
      image: room1,
      status:'Available'
    },
    {
      id: 2,
      room_number:'3',
     Room_Type: "Deluxe Room",
     description:'A serene escape featuring a private terrace overlooking our manicured gardens.',
      price: 120,capacity:2,
      image: room2,
      status:'Available'
    },
    {
      id: 3,
      room_number:'1',
      Room_Type: "Deluxe Room",
      description:'A serene escape featuring a private terrace overlooking our manicured gardens.',
      price: 150,
      capacity:2,
      image: room3,
      status:'Available'
    },
    {
      id: 4,
      room_number:'2',
      Room_Type: "Deluxe Room",
      description:'A serene escape featuring a private terrace overlooking our manicured gardens.',
      price: 120,capacity:2,
      image: room4,
      status:'Available'
    },
    {
      id: 5,
      room_number:'3',
      Room_Type: "Garden Terrace",
      description:'A serene escape featuring a private terrace overlooking our manicured gardens.',
      price: 450,
      capacity:2,
      image: room5,
      status:'Available'
    },
    {
      id: 6,
      room_number:'4',
       Room_Type: "Deluxe Ocean View",
      description:'Wake up to breathtaking ocean panoramas from this spacious, light-filled suite.',
      price: 650,capacity:2,
      image: room6,
      status:'Available'
    },
    
    {
      id: 7,
      room_number:'5',
      Room_Type: "Presidential Suite",
      description:'The pinnacle of luxury living. Expansive living areas, butler service, and pure opulence.',
      price: 120,capacity:2,
      image: room4,
      status:'Available'
    },
    {
      id: 8,
      room_number:'6',
      Room_Type: "Presidential Suite",
      description:'The pinnacle of luxury living. Expansive living areas, butler service, and pure opulence.',
      price: 120,capacity:2,
      image: room4,
      status:'Available'
    },
  ];


export const APIUsers =[
    {
        id:1,
        Booking_Info:'Mounir azzaoui ',
        img:img,
        Room_Type:'Single Room',
        check_in:'Oct24, 2023',
        check_out:'Oct29, 2023',
        amount:'$500',
        status:'Confirmed',
        actions:'View'
    },
    {
        id:2,
        Booking_Info:'Ahmed',
        img:ah,
        Room_Type:'Double Room',
        check_in:'Oct25, 2023',
        check_out:'Oct30, 2023',
        amount:'$800',
        status:'Pending',
        actions:'View'
    },
    {
        id:3,
        Booking_Info:'Ahmed',
        img:img,
        Room_Type:'Double Room',
        check_in:'Oct25, 2023',
        check_out:'Oct30, 2023',
        amount:'$800',
        status:'Pending',
        actions:'View'
    },
    {
        id:4,
        Booking_Info:'Salma',
        Room_Type:'Suite',
        img:sa,
        check_in:'Oct26, 2023',
        check_out:'Oct31, 2023',
        amount:'$1200',
        status:'Cancelled',
        actions:'View'
    },
    {
        id:1,
        Booking_Info:'Mounir azzaoui ',
        img:img,
        Room_Type:'Single Room',
        check_in:'Oct24, 2023',
        check_out:'Oct29, 2023',
        amount:'$500',
        status:'Confirmed',
        actions:'View'
    },
    {
        id:2,
        Booking_Info:'Ahmed',
        img:ah,
        Room_Type:'Double Room',
        check_in:'Oct25, 2023',
        check_out:'Oct30, 2023',
        amount:'$800',
        status:'Pending',
        actions:'View'
    },
    {
        id:3,
        Booking_Info:'Ahmed',
        img:img,
        Room_Type:'Double Room',
        check_in:'Oct25, 2023',
        check_out:'Oct30, 2023',
        amount:'$800',
        status:'Pending',
        actions:'View'
    },
    {
        id:4,
        Booking_Info:'Salma',
        Room_Type:'Suite',
        img:sa,
        check_in:'Oct26, 2023',
        check_out:'Oct31, 2023',
        amount:'$1200',
        status:'Cancelled',
        actions:'View'
    }
]