const main=document.querySelector('body');

//when we click get co-orrdinates 
main.addEventListener('click',(e)=>{
    
    const circleElem=document.createElement('div')
    circleElem.classList.add('circle')
    circleElem.textContent='i love u❤️'
    circleElem.style.top=`${e.clientY-45}px`
    circleElem.style.left=`${e.clientX-45}px`
    const color=['rgba(80, 80, 232, 0.841)' ,'pink' ,'rgba(229, 65, 93, 0.794)','yellowgreen','rgba(100, 239, 193, 0.79)','olive' , 'orange' ,'purple']
    circleElem.style.backgroundColor=color[Math.floor(Math.random()*8)]
    main.append(circleElem)

    // for removing the circle after certain time
    setTimeout(()=>{
        circleElem.remove();
    },5000)
})