const mainCont=document.querySelector('form')
const taskInput = document.getElementById('task');
const addBtn=document.getElementById('btn')
const taskList=document.getElementById('list');
const emptyMsg=document.getElementById('noTask');

let list=[]

//add task in list
mainCont.addEventListener('submit',(e)=>{
    e.preventDefault();
    const task=taskInput.value.trim();
    // console.log(task)

    if(task=="") return;

    

    const parent=document.createElement('div');
    parent.style.marginBottom='20px';

    const textSpan=document.createElement('span');
    textSpan.textContent=task;
    textSpan.style.marginRight='90px';
    textSpan.style.padding='5px';
    textSpan.style.border='1px solid';
    textSpan.style.borderRadius='2px';
    textSpan.style.backgroundColor='white';
    textSpan.style.color='black'

    const doneBtn=document.createElement('button');
    doneBtn.textContent='Done';
    doneBtn.style.backgroundColor='rgb(40, 212, 40)';
    doneBtn.style.width='60px';
    doneBtn.classList.add('btn')
    doneBtn.style.marginRight='30px';

    const delBtn=document.createElement('button');
    delBtn.textContent='Delete';
    delBtn.style.marginRight='30px';
    delBtn.style.width='60px';
    delBtn.classList.add('btn')
    delBtn.style.backgroundColor='rgba(243, 63, 63, 0.94)';
    

    parent.append(textSpan,doneBtn,delBtn);

    taskList.append(parent);

    doneBtn.addEventListener('click',()=>{
        textSpan.style.backgroundColor='rgb(40, 212, 40)';
    })

    delBtn.addEventListener('click',()=>{
        parent.remove();
    })
    
    mainCont.reset();
})

