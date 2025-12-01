import Image from 'next/image'
import React from 'react'
import { IoArrowForwardSharp } from "react-icons/io5";
import { AppleGray, IphoneImage, SliderPaginatin } from '../../../public/Images'






export const Slider = () => {
  return (
    <div className="flex flex-col pb-3 items-center  mt-10 ml-12 w-full bg-black ">
      <div className='flex flex-row items-start justify-between mx-auto text-nowrap gap-16 '>

        <div className=' mt-12 ml-10 flex flex-col gap-5'>

        <div className='flex items-center justify-start gap-2 '>
        <Image src={AppleGray} width={40} height={40}></Image>
        <p className='text-white text-sm'>iPhone 14 Series</p>
        </div>
        <h1 className='text-white text-5xl font-semibold leading-16 '>
            Up to 10% <br/> off Voucher
        </h1>
        <button className='text-white text-sm flex items -center gap-3 underline'>
            Shop Now <IoArrowForwardSharp />
        </button>
        </div>
        <div className='flex w-full justify-end '>

        <Image src={IphoneImage}></Image>
        </div>
      </div>
      <div className='flex'>
        <Image src={SliderPaginatin}></Image>
      </div>

    </div>
  )
}


