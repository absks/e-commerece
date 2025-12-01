"use client"
import React from 'react'

export const TopBar = ({title, button_title}) => {

    const option=[
        {
            id:1,
            title:"Enlish",
            value:"En"
        },
        {
            id:2,
            title:"Urdu",
            value:"Ur"
        },
        {
            id:3,
            title:"Arabic",
            value:"Ar"
        }
    ]


  return (
    <div className='w-full text-white p-3  bg-black flex text-sm  items-center justify-end '>
        <div className='flex gap-2 mr-56 items-center'>
        <h1 className='font-normal'>
            {title}
        </h1>
        <button className='font-semibold underline'>
            {button_title}
        </button>    
        </div>
        <select className='bg-black mr-36 pr-2 focus:outline-none' id="languages">
            <option value="En">English</option>
            <option value="Ur">Urdu</option>
            <option value="Ar">Arabic</option>
        </select>
    </div>
  )
}



