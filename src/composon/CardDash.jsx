import React from 'react'

function CardDash({tile,icon_1,icon_2,nubr,dis,div}) {
    
  return (
    <div className='w-[320px] h-[240px] flex flex-col justify-between rounded-lg shadow-md p-5 bg-[#fff] hover:shadow-lg transition-shadow duration-300'>
        <div className="flex justify-between">
            <i className={icon_1}></i>
            
                {icon_2}
           
        </div>
        <h2 className='text-gray-500'>{tile}</h2>
        <p className="text-[2em] font-bold">{nubr} <span className='text-gray-400 text-[0.45em] font-normal'>{dis}</span></p>
        <div className="">{div}</div>
    </div>
  )
}

export default CardDash