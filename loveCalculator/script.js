const form=document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    const boy=document.getElementById('boy');
    const girl=document.getElementById('girl');

    const child1=boy.value.length;
    const child2=girl.value.length;

    const result=Math.pow(child1+child2,3)%101;
    console.log(result)
    document.querySelector('h2').textContent=`Result : ${result}%`;
    form.reset();
})