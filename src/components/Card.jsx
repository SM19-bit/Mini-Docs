import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { PiDownloadSimpleBold } from "react-icons/pi";
import { IoMdClose } from "react-icons/io";
import { motion, scale } from "motion/react"

function Card({ data, reference }) {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{ scale: 1.2 }} dragElastic={0.1} class='relative flex-shrink-0 w-60 h-72 rounded-[40px] bg-zinc-900 text-white p-5 overflow-hidden py-10 px-7'>
      <FaRegFileAlt />
      <p className='text-sm leading-tight mt-5 font-semibold'>{data.desc}</p>
      <div className='footer absolute bottom-0 w-full  left-0'>
        <div className='flex justify-between items-center mb-2 px-8 py-3'>
          <h5>{data.filesize}</h5>
          <span className='w-5 h-5 rounded-full flex item-center justify-center '>
            {data.close ? <IoMdClose /> : <PiDownloadSimpleBold />}
          </span>
        </div>
        {
          data.tag.isOpen && (
            <div className={`tag w-full py-4 ${data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600"} justify-center flex item-center`}>
              <h3 className='text-md font-smibold'>{data.tag.text}</h3></div>)
        }
      </div>
    </motion.div>
  )
}

export default Card