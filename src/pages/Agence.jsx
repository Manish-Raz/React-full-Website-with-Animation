import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imageDivRef = useRef(null);
  const imageRef=useRef(null);
 

  //array of images that will be used is displaying image in imageDivRef while scrolling
  const imageArray=[
    'https://images.unsplash.com/photo-1546464677-c25cd52c470b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1627283391728-701007067e7e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1708893634094-f6604d94e43f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1712652056542-58ca6baac1d3?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1703867736622-f5cad7e26355?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1695760832442-6e4f479f8786?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1618807963539-959eec192dce?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1680879419610-d4e3434a3836?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1680879419610-d4e3434a3836?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
,
  ]

  useGSAP(function(){
    gsap.to(imageDivRef.current,{
      scrollTrigger:{
        trigger:imageDivRef.current,
        // markers:true,
        start:'top 24%',
        end:'top -70%',
        pin: true,
        onUpdate: (elem)=>{
          let imgIndex;
          if(elem.progress<1){
             imgIndex= Math.floor(elem.progress * imageArray.length); //we don't use this as if we have nine img so 9*1 =9 and we know the array last index is 8 so it won't work here 


          }
          else{
            imgIndex = imageArray.length-1;

          }
          
        
         imageRef.current.src =imageArray[imgIndex]
        }
       

      }
    })

  })
  return (

<div>

  <div className='section1'>
      <div ref={imageDivRef} className=' absolute h-[20vw] overflow-hidden rounded-3xl w-[15vw]   top-45 left-[32vw]'>
        <img  ref={imageRef} className='h-full w-full object-cover' src="https://plus.unsplash.com/premium_photo-1677094766815-e0fe790e364a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
      </div>
      <div className='relative'>
        <div className='mt-[56vh]'>
          <h1 className='text-[21vw] uppercase   text-center leading-[14vw]'>Soixan73 <br />Douze</h1>
        </div>
        <div className='pl-[50%] '>
          <p className='text-2xl wrap-break-word whitespace-normal'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes</p>

        </div>
      </div>
    </div>
    <div className='section2  h-screen'></div>

</div>
)
    
}

export default Agence
// ( in terminal : npm i gsap) to install gsap
//gsap is there but to work with  react nicely gsap has provided a plugin -gsap/react so in terminal: npm i @gsap/react == this will install all react based dependecies that will help us to write gsap code in react
//here we will use a hook called useRef
//useRef basically select any element..react says not  to select any element directly..it says to use reference 
//useRef is given to div containing img so when we talk of imageDivRef then it is taking that whole div reference
//imageDivRef.current will give element where this useRef is used that is img wala div
//scrolltrigger is not known by react so we also import that
// gsap.registerPlugin(ScrollTrigger); this line will initialize our scrolltrigger so that we can use it nicely
//start:'top 32.3%', end:'top -100%'...scrolltrigger will work from top 32.3% to till we get second section(100% width) so -100% is used
//pin are made true above means that element will be pinned for that % defined above //when scroller get -100% pin is removed
//imageRef is created and ref is given to imag of div 
//now image array is created so that with scroll we change the image
//at scroll I am not able to get image at last scroll which i will do later on
//need to revise gsap code first time it looks scary
