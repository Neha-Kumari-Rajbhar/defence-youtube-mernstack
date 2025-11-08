const result=document.getElementById('result')

setInterval(()=>{
    const currtime=Date.now()
const olympictime=new Date(2028,6,14).getTime();

let timer=olympictime-currtime

const day=Math.floor((timer)/(1000*60*60*24))
timer%=(1000*60*60*24)

const hour=Math.floor((timer)/(1000*60*60))
timer%=(1000*60*60)

const min=Math.floor((timer)/(1000*60))
timer%=(1000*60)

const sec=Math.floor((timer)/(1000))
timer%=(1000)

result.textContent=`${day}D : ${hour}h : ${min}m : ${sec}s`
},1000)