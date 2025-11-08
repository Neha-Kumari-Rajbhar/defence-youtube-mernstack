
 const main=document.querySelector('div')
setInterval(()=>{
   

let neha=new Date()

console.log(neha.toLocaleTimeString())
main.textContent=neha.toLocaleTimeString()

},1000)
