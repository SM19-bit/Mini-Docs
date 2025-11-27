import React from 'react'
import Card from './Card'
import { use } from 'react'
import { useRef } from 'react'             


function Foreground() {

  const ref =useRef(null); // card to not drag outside the screen
  const data = [
    {
    desc: "This is Suraj",
    filesize: ".8mb",
    close: false,
    tag: {isOpen: true, text: "Download Now", tagColor: "green"}
  },
  {
    desc: "This is Suraj",
    filesize: ".8mb",
    close: false,
    tag: {isOpen: false, text: "Download Now", tagColor: "green"}
  },
  {
    desc: "This is Suraj",
    filesize: ".8mb",
    close: false,
    tag: {isOpen: true, text: "Download Now", tagColor: "blue"}
  }
]
  
  return (
    <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5'>
    {data.map((item, index)=>(
      <Card data={item} reference={ref} />
    ))}
    </div>
  )
}

export default Foreground