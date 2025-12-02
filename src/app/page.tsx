
"use client"
import Image from "next/image";
import styles from "./page.module.css";
import Canvass from "@/app/Componets/Canvas";
import gsap  from "gsap";
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis'

import img from "../../public/next.svg"
import { useCallback, useEffect, useRef, useState } from "react";
import Page22 from "@/app/Componets/page2";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDispatch, useSelector } from "react-redux";
import { initialuser, setusewrdata } from "./store/userslice";
gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepancies 
// import LocomotiveScroll from  "locomotive-scroll";
 gsap.registerPlugin(ScrollTrigger);
 
export default function Home() {
  let imgRef=useRef<HTMLDivElement[]>([] )
  let value :initialuser=useSelector((state:any)=>state.user)

  console.log(value,"value in home page")
let dispach=useDispatch()
let containerref=useRef(null)

// Add `useEffect` to your React imports: 
// import { useRef, useState, useEffect } from "react";

const scrollRef = useRef<any>(null);


let scrollto=useCallback(()=>{
const target = document.querySelector('#js-target');
dispach(setusewrdata({key:"name",value:"adhil noto-sans-jp  text-7xl text-amber-200         "}))
scrollRef.current.scrollTo(target);
},[scrollRef])


useEffect(() => {
  let lerpv=0.1
// Initialize Lenis
const lenis = new Lenis({smoothWheel: true,lerp:lerpv,

});

// Use requestAnimationFrame to continuously update the scroll
function raf(time:any) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
  // Initialize Lenis

// Listen for the scroll event and log the event data
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);
lenis.on("scroll", ScrollTrigger.update);


let  cardstics=document.querySelectorAll(".cardstic");
let cards:HTMLElement[] = gsap.utils.toArray(".cardstic");
// ScrollTrigger.create({
//   trigger: ".cards",
//   pin: true
// });

cards.forEach((el,i)=>{

if(i<cards.length-1){
    gsap.to(el,{
    
    scale:0.5,duration:1,
    scrollTrigger:{
      trigger:el,
      start:"top+=100 40%",
      end:"bottom 15%",
      markers:true,scrub:true,
      endTrigger:cards[cards.length-2],
      pin:true,
      pinSpacing:false
      
    }
  })
}else{
  ScrollTrigger.create({  trigger:el,
      start:"top+=100 40%",
      end:"bottom 15%",
      markers:true,scrub:true,
      endTrigger:cards[cards.length-2],
      pin:true,
      pinSpacing:false})
}

})



// ScrollTrigger.create({
//   trigger: ".cardccontainer",
//   start: "top top",
//   end: "+=2000",
//   pin: ".cardccontainer",
//   pinSpacing: true,
//   markers: true
// });



let frgs = gsap.utils.toArray(".fr");
let srgs = gsap.utils.toArray(".sr");

// gsap.from(".fr", {
//   y: 100,
//   opacity: 0,
//   duration: 1,
//  stagger:0.8,
//   ease: "power3.out",
//   scrollTrigger: {
//     trigger: ".confr", // parent container
//     start: "top 80%",
//     end: "bottom 20%",
//     scrub: true,
//     markers: true
//   }
// });


// srgs.forEach((el: any) => {
//   gsap.from(el, {
//     y: -100,
//     opacity: 0,
//     duration: 1,
//     stagger:0.8,
//     ease: "power3.out",
//     scrollTrigger: {
//       trigger: el,
//       start: "top 80%",
//       scrub: true,
    
//     }
//   });
// });


let timelitext=gsap.timeline(
  { scrollTrigger: {
    trigger: ".fr", // parent container
    start: "top 90%",
    end: "bottom 40%",
    scrub: true,
    // markers: true
  }}
)

timelitext.from(frgs,{
  y: 100,
  opacity: 0,
  duration: 1,
 stagger:0.8,
  ease: "linear",
})

timelitext.from(srgs,{
  y: -100,
  opacity: 0,
  duration: 1,
 stagger:0.8,
  ease: "linear",
},">")
timelitext.to(".adhil",{
  scale:10* window.innerWidth/window.innerHeight,
  duration: 1,

  ease: "linear",
},">")
timelitext.to(".adhil",{
 opacity:0,
  duration: 1,

  ease: "linear",
},">")
console.log("is frr",frgs)
    // PARALLAX EFFECT
    imgRef.current.forEach((el, index) => {
      const img = el.querySelector("img");
let  randomx =gsap.utils.random(-100,100)

console.log(randomx,"is ransomxxx")
      // FADE-IN EFFECT
gsap.set(img, {

transformOrigin: `${randomx<0 ? "0" : "100"}% 50%`,
scale:0
})

      gsap.from(el, {
        opacity: 0,
        y: 50,
     
       scale:0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "20% 85%",
          scrub: true,
        },
      });

    
      // PARALLAX EFFECT
      
      gsap.to(img, {
  scale: 1.3 ,
  scrollTrigger: {
    trigger: img,
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  }
});
 
    });

    let locomotive: any = null;

    import("locomotive-scroll").then((module) => {
      locomotive = new module.default({
        el: document.querySelector("[data-scroll-container]") as HTMLElement,
        smooth: true,
        smartphone: {
  smooth: true,

},
tablet: {
  smooth: true,
  breakpoint: 0, // applies on all tablets
}
,lerp:lerpv
      
      });
      scrollRef.current = locomotive;
      locomotive.on("scroll", ScrollTrigger.update);
    
    });


    dispach(setusewrdata({key:"email",value:"adhil noto-sans-jp  text-7xl text-amber-200         @example.com"}))
    console.log(value,"iss nsew value")
    return () => {
       lenis.destroy();
      locomotive?.destroy();
    };
  }, []);
const [sta, setsta] = useState(true)
  let  ANIMATIOCIRCLE=useRef<any>(null)
  useGSAP(()=>{
  gsap.set(".roundcurcle",{
      width:"50px",
      zIndex:-1,
     scale:0,
    
      height:"50px",
    // clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
// clipPath: "circle(50% at 50% 50%)",
// clipPath:"circle(50% at 50% 50%)",
     backgroundColor: sta ? "white" : "yellow",
     position:"absolute",
     top:"50%",
     left:"50%",
      borderRadius:"50%",
    
    
    })
   ANIMATIOCIRCLE.current=  gsap.to(".roundcurcle", {

    
      duration:0.6,
      ease:"linear",
scale:30*window.innerWidth/window.innerHeight,

    
  //  clipPath: "polygon(0% 0%, 0% 100%, 25% 100%, 25% 25%, 75% 25%, 75% 75%, 25% 75%, 25% 100%, 100% 100%, 100% 0%)",
     
    });
  },{dependencies:[sta]})

  return (
    

  
   <div
  ref={containerref}
  data-scroll-container
  className="w-full h-auto overflow-x-hidden "
>







   <div  className={`roundcurcle max-h-[100px]`}>
  
  </div>
    <section >


    {/* <button onClick={scrollto}>scroolto</button> */}

   
    <Canvass startyindex={2}/>
    <Canvass startyindex={1200}/>
<button  
className={`w-[auto] p-3 bg-amber-600 h-20 text-white rounded-md mt-5`}
onClick={()=>{
setsta(!sta)

console.log(sta,"is sta")
ANIMATIOCIRCLE?.current?.restart()


console.log(ANIMATIOCIRCLE.current)
}}>resedtanuimatyionj</button>



  </section>
<Page22/>

<section    className="w-full h-screen bg-amber-950">


<div className="  flex confr justify-center items-center h-full  gap-4    flex-row    flex-wrap" id="js-target">
  
<div className="adhil jp-text text-7xl  text-amber-200     fr     ">A</div>
<div className="adhil jp-text  text-7xl text-amber-200      sr   ">D</div>
<div className="adhil jp-text  text-7xl text-amber-200    fr     ">H</div>
<div className="adhil jp-text  text-7xl text-amber-200     sr    ">I</div>
<div className="adhil jp-text  text-7xl text-amber-200    fr     ">L</div>


</div>

</section>
{/* <section className="w-full min-h-[200vh] flex flex-col items-center bg-green-500 p-8"> 
  <div className="cardstic w-3xs flex flex-col h-[400px] sticky top-10 gap-y-3 bg-amber-100 mb-10">
    <img src="/ima.jpeg" alt="" className="w-full h-[200px]" />
    <p>hello</p>
  </div>
</section> */}
<section className="w-full bord bg-blue-300  pb-[15vh]  h-auto flex justify-center items-center">
 <section className="cards      pb-[15vh] ">
  <div className="cardstic">Card 1</div>
  <div className="cardstic">Card 2</div>
  <div className="cardstic">Card 3</div>
  <div className="cardstic">Card 4</div>
</section>

</section>


<section className="w-full min-h-screen  bg-green-500 p-8">
  <div className="grid grid-cols-8    bg-yellow-50   grid-rows-10" id="maindivgr" style={{ gridAutoRows: "minmax(200px, auto)" }}>
    { Array.from({ length: 40 }).map((_, index) => {
      const randomRow = Math.floor(Math.random() * 20);
      const randomCol = Math.floor(Math.random() * 8);
     return  (
      <div   
        key={index} 
        ref={(el) => {
    if (el) imgRef.current[index] = el; // safe check
  }}
        className="col-span-1 row-span-1  overflow-hidden rounded m-1"
        style={{
        gridRowStart: randomRow+Math.random() * 2 ,
        left: randomRow+Math.random() * 2,

        gridColumnStart: randomCol ,
        } as React.CSSProperties}
      >
        <img   
        src={`https://picsum.photos/400/300?random=${index}`}
        alt={`Grid item ${index + 1}`}
        className="w-full h-full object-cover"
        />
      </div>
      );
    })}
  </div>

  <div className="absolute top-0 left-0 w-full h-full  text-5xl font-medium">hloo
      </div>
</section>



    </div>
      
  );
}
