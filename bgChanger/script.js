// const red=document.getElementsByClassName('.red')

// red.addEventlistener('c')


const parent=document.getElementById('parent');

parent.addEventListener('click',(e)=>{
    console.log(e.target)
    const child=e.target;
    const bgChanger=document.querySelector('body');
    bgChanger.style.backgroundColor=child.id;
})