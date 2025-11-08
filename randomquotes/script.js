const quotes = [
  "Believe in yourself — even when no one else does.",
  "Every small step brings you closer to your dream.",
  "Success is not final, failure is not fatal: it’s the courage to continue that counts.",
  "Don’t wait for opportunity. Create it.",
  "Discipline beats motivation every single time.",
  "Dream big, start small, act now.",
  "Your future is created by what you do today, not tomorrow.",
  "It always seems impossible until it’s done.",
  "You don’t have to be perfect, just consistent.",
  "Push yourself because no one else is going to do it for you.",
  "Hard work beats talent when talent doesn’t work hard.",
  "The best view comes after the hardest climb.",
  "Mistakes are proof that you are trying.",
  "Stay focused and never give up on what you truly want.",
  "If it doesn’t challenge you, it won’t change you.",
  "Don’t compare your beginning to someone else’s middle.",
  "You’re stronger than you think and smarter than you believe.",
  "Keep going — your future self will thank you.",
  "Great things never come from comfort zones.",
  "Be patient. Every success story takes time."
];

const changed= document.querySelector('button');
const quoteText=document.querySelector('h1')

changed.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*20);

    quoteText.textContent=quotes[index];
})