import React from 'react'
import { IoIosArrowForward } from "react-icons/io";

export const Catagory = () => {
    const Catagories=[{
            id:1,
            title:"Women's Fashion"
        },{
            id:2,
            title:"Men's Fashion "
        },{
            id:3,
            title:"Electronics"
        },
        {
            id:4,
            title:"Home & Lifestyle"
        },{
            id:5,
            title:"Medicine"
        },{
            id:6,
            title:"Sports & Outdoor"
        },{
            id:7,
            title:"Baby's & Toys"
        },{
            id:8,
            title:"Groceries & Pets"
        },{
            id:9,
            title:"Health & Beauty"
        }
    ]
    
  return (
    <div className="border-r pt-10 pr-8 flex flex-col gap-4 ">
                     
                   {
                    Catagories.map((item,index)=>(
                        <p className="text-nowrap flex items-center justify-between gap-12" key={item.id}>
                            {item.title} {item.id === 1 || item.id === 2 ? <IoIosArrowForward className=''/> : ""}
                        </p>
                    ))}
                </div>
  )
}


