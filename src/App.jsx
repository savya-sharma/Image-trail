import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'


const imagesList = [
  // Add your image sources here
  'https://i.pinimg.com/736x/2e/36/19/2e361902f3184f033209a911150e94fc.jpg',
  'https://i.pinimg.com/736x/6d/83/7c/6d837cd85aa7f40c4d4e8bf1e8a3f2b1.jpg',
  'https://i.pinimg.com/1200x/71/a2/29/71a229b4248959dd3291a7727d4fbf2d.jpg',
  'https://i.pinimg.com/736x/7e/ac/3c/7eac3c3ab2cc00ff7dcd9bea799bc17a.jpg',
  'https://i.pinimg.com/1200x/1c/01/97/1c01973f9d1ccba5850887b216933082.jpg',
  'https://i.pinimg.com/736x/a2/46/cf/a246cf3f0e69c7f92559bda73d555930.jpg',
  'https://i.pinimg.com/736x/79/8e/dd/798edd331603d3b6e11e338000e02a3d.jpg',
  'https://i.pinimg.com/736x/fe/ac/aa/feacaa995e25fab878b7b76e5a2741f0.jpg',
  'https://i.pinimg.com/736x/0c/87/de/0c87de3847475719f379f492280f78c7.jpg',
  'https://i.pinimg.com/1200x/41/30/54/4130541000d01d5ba0561640b6d14b2a.jpg',
];

const App = () => {

  const imagesRef = useRef([]);
  const containerRef = useRef(null);
  const zIndexCounter = useRef(1);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    imagesRef.current.forEach((img) => {
      gsap.set(img, { opacity: 0, scale: 1, x: 0, y: 0, zIndex: 1 });
      // Fade out (disappear) after a slight delay (e.g., 1 second)
      gsap.to(img, {
        opacity: 1,
        delay: 7,
        duration: 0.3,
        overwrite: true // Make sure earlier tweens don't collide
      });
    });
  }, []);


  useEffect(() => {
    let imageIndex = 0;
    let ticking = false;

    function showTrailImage(x, y) {
      const imgEl = imagesRef.current[imageIndex];
      const z = ++zIndexCounter.current;


      //SET MOUSE POSITION 
      gsap.killTweensOf(imgEl); ///it stops the animation of the image if it is already animating 
      gsap.set(imgEl,
        {
          opacity: 1, scale: 1.2, zIndex: z,
          x: x - imgEl.offsetWidth / 2 + 10,  //half of the image width
          y: y - imgEl.offsetHeight / 2 + 10
        });

      // SET MOUSE POSITION - CENTER    
      const offset = 250;
      gsap.to(imgEl,
        {
          duration: 1.2,
          x: x - imgEl.offsetWidth / 2 + 10,
          y: y - (imgEl.offsetHeight / 2 + 10) + offset,
          scale: 1.1,
          opacity: 0,
          delay: 0.4,
          overwrite: true, // kill any other tweens that are currently running
          ease: "power3.out"
        })

      imageIndex = (imageIndex + 1) % imagesList.length;  //when it reaches the end of the array it will start from the beginning.

    }

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = containerRef.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        //current position - last position 
        const dx = mouseX - lastPos.current.x;
        const dy = mouseY - lastPos.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);  // Calculate the distance between the last position and the current position.

        if (distance > 90) {  //if the distance is greater than 80px then show the image
          showTrailImage(mouseX, mouseY);
          lastPos.current = { x: mouseX, y: mouseY };
        }
        ticking = false;
      });
    };



    containerRef.current?.addEventListener('mousemove', handleMouseMove);
    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener('mousemove', handleMouseMove);
      }
    }
  })




  return (
    <>
      <div className='relative w-full h-screen overflow-hidden'>
        <div
          ref={containerRef}
          className="content absolute inset-0 z-40 rounded flex flex-col justify-center items-center"
        >
          <h1 className='text-[4em] leading-[1.2em]'>Move your mouse</h1>
          <p className='text-[1.4em]'>Move your mouse to see the effect</p>
          {imagesList.map((src, i) => (
            <img
              ref={el => (imagesRef.current[i] = el)}
              key={i}
              src={src}
              alt=""
              className="content__img bg-black absolute top-0 left-0 w-[10vw] h-[20vh] object-cover pointer-events-none rounded-lg"
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App
