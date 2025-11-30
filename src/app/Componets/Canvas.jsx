
"use client"
import React, { useEffect ,useRef, useState} from 'react'

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepancies 

import Canvasimages from "@/app/utils/images"
function Canvass({startyindex}) {


    
    let Canvasr=useRef(null)
const [index, setindex] = useState({value:startyindex ??0})




useGSAP(() => {
	// gsap code here...

gsap.to(index,{
    value:index.value+149,
    duration:3,delay:1,
    ease:"linear",
    repeat:-1,
    onStart:()=>{
  
       setInterval(() => {
            setindex({value:Math.floor(index.value)})

       }, 1000);
        console.log(Canvasimages.length)
    }
})
 




} ); // <-- scope is for selector text (optional)




    useEffect(() => {
        let canvs = Canvasr.current
        let ctx = canvs.getContext('2d')
        let scale=window.devicePixelRatio
        // Load and draw the first image
        const firstImage = Canvasimages[index.value]
        const img = new Image()
        img.onload = () => {
            canvs.width = canvs.offsetWidth *scale
            canvs.height = canvs.offsetHeight*scale
            canvs.style.width=`${canvs.offsetWidth }px`
            canvs.style.height=`${canvs.offsetHeight }px`
            ctx.drawImage(img, 0, 0,canvs.offsetWidth,canvs.offsetHeight)
        }
        img.src = firstImage
       
        return () => {
        }
    }, [index])
    
  return (
    <canvas ref={Canvasr}  className='w-[230px] h-[230px]' id='canvas'></canvas>
  )
}

export default Canvass