"use client"
import React from 'react'
import { NavLinks } from '@/routes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LuSearch,LuHeart } from "react-icons/lu";
import { IoCartOutline } from "react-icons/io5";


export const Navbar = () => {
    const currentPath=usePathname();
    
  return (
    <div className='flex justify-between mt-11 items-center mx-32'>
      <h1 className='font-bold text-2xl'>
        Exclusive
      </h1>
      <p className='text-sm flex gap-12 '>
        {
          NavLinks.map((item,index)=>(
            <Link key={index} href={item.src} className={`${item.src === currentPath ? "underline" : ""}`}>
              {item.title}
            </Link>
          ))
        }
      </p>
      <div className='flex items-center justify-between gap-6 focus:outline-none'>
        <div className='flex items-center relative' >
        <input type="search" className='bg-[#F5F5F5] py-1.5 pr-14 pl-5 focus:outline-none rounded-sm text-xs' placeholder='What are you looking for?' />
        <LuSearch size={20} className='absolute right-2'/>
        </div>
        <div>
          <LuHeart size={24}/>
        </div>
         <div>
          <IoCartOutline size={24}/>
         </div>
      </div>
    </div>
  )
}


