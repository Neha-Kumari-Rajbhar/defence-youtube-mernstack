// 🌌 Zodiac signs with date ranges
const zodiacSigns = [
  { sign: "Aries", start: "03-21", end: "04-19", element: "Fire" },
  { sign: "Taurus", start: "04-20", end: "05-20", element: "Earth" },
  { sign: "Gemini", start: "05-21", end: "06-20", element: "Air" },
  { sign: "Cancer", start: "06-21", end: "07-22", element: "Water" },
  { sign: "Leo", start: "07-23", end: "08-22", element: "Fire" },
  { sign: "Virgo", start: "08-23", end: "09-22", element: "Earth" },
  { sign: "Libra", start: "09-23", end: "10-22", element: "Air" },
  { sign: "Scorpio", start: "10-23", end: "11-21", element: "Water" },
  { sign: "Sagittarius", start: "11-22", end: "12-21", element: "Fire" },
  { sign: "Capricorn", start: "12-22", end: "01-19", element: "Earth" },
  { sign: "Aquarius", start: "01-20", end: "02-18", element: "Air" },
  { sign: "Pisces", start: "02-19", end: "03-20", element: "Water" }
];

// 🌟 Compliments (31)
const compliments = [
  "You radiate an aura of balance and grace.",
  "Your intuition is stronger than the tides of the moon.",
  "You have the courage of Mars guiding your path.",
  "Your smile lights up darker constellations.",
  "Your heart shines like a Leo’s sun.",
  "The universe admires your patience and strength.",
  "You attract harmony wherever you go.",
  "You bloom even in cosmic chaos.",
  "Your energy feels written in the stars.",
  "You’re a natural-born dreamer with grounded wisdom.",
  "You heal people without even realizing it.",
  "Your creativity is blessed by Venus herself.",
  "You balance logic and emotion beautifully.",
  "You are the calm within cosmic storms.",
  "You inspire those who orbit around you.",
  "You have a magnetic charm that’s rare to find.",
  "Your destiny sparkles brighter every sunrise.",
  "You’re proof that stardust can walk and talk.",
  "You bring peace where there’s confusion.",
  "Your laughter could wake sleeping galaxies.",
  "You lead like a warrior of light.",
  "Your confidence is aligned with Jupiter’s luck.",
  "You carry ancient wisdom in your soul.",
  "You were born to guide, not follow.",
  "The cosmos smiles each time you believe in yourself.",
  "You reflect lunar beauty in your emotions.",
  "You’re a storm and sunshine perfectly balanced.",
  "Your aura hums with divine potential.",
  "You turn obstacles into constellations of hope.",
  "Even Mercury admires how fast your mind moves.",
  "Your light helps others find their way."
];

// 💫 Victim Card Compliments (20)
const victimCardCompliments = [
  "The universe knows you’ve fought battles no one saw.",
  "Even Saturn pauses when you cry — your pain has purpose.",
  "Stars bend to comfort you in your darkest hours.",
  "You’ve carried karma heavier than most souls.",
  "Your tears are proof of your cosmic resilience.",
  "Even the moon envies how you survive phases.",
  "You’re not broken; you’re transforming like Pluto demands.",
  "The world tests old souls like you the hardest.",
  "Pain shaped your destiny, not destroyed it.",
  "Your scars tell stories written by constellations.",
  "The zodiac whispers — you were never meant to quit.",
  "You’ve danced with chaos and still glow divine.",
  "Even retrogrades can’t dull your spirit.",
  "You’re the phoenix that astrology forgot to warn about.",
  "The universe didn’t forget you — it’s refining you.",
  "Your struggles are just Saturn’s blessings in disguise.",
  "Every heartbreak rewired your cosmic alignment.",
  "Astrologically unstoppable — just delayed by destiny.",
  "Your silence carries more truth than most horoscopes.",
  "You weren’t defeated — only divinely redirected."
];

// 🔮 Future Recommendations (30)
const recommendations = [
  "Trust the process — Jupiter is aligning luck in your favor.",
  "Avoid impulsive decisions during Mercury retrograde.",
  "A new connection will change your energy this month.",
  "Your career path will bloom after you let go of fear.",
  "The next moon cycle brings emotional clarity.",
  "Be patient — Saturn rewards discipline, not haste.",
  "Take risks; Mars fuels your inner fire this week.",
  "Practice gratitude to attract more abundance.",
  "Focus on your health — your body mirrors your stars.",
  "Speak your truth; the cosmos listens to honesty.",
  "Spend time near water to cleanse emotional energy.",
  "Revisit unfinished dreams — the universe still supports them.",
  "Avoid drama — Venus prefers peace over power.",
  "You’ll soon receive a message that confirms your purpose.",
  "Don’t chase — align, and what’s meant will flow naturally.",
  "A spiritual awakening is closer than you think.",
  "Trust your intuition more than external opinions.",
  "Plan something creative — Neptune inspires your ideas.",
  "A new friendship will open unexpected doors.",
  "Forgive the past — you’re entering a new frequency.",
  "Don’t resist change; Uranus thrives on transformation.",
  "Your finances improve with consistent effort.",
  "The stars suggest journaling — clarity follows reflection.",
  "Reconnect with nature to ground your thoughts.",
  "Luck follows your courage this season.",
  "A heartfelt conversation brings healing energy.",
  "Let go of guilt — the cosmos forgives quicker than humans.",
  "You’ll attract what you are, not what you want.",
  "Stay humble — big blessings are near.",
  "The universe is silently preparing your breakthrough."
];

const form=document.querySelector('form')

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=document.getElementById('name').value
    const day=document.getElementById('day').value
    const month=document.getElementById('month').value
    const year=document.getElementById('year').value

    console.log(month)
    const text= `Hi ${name} , Your Zodiac sign in ${zodiacSigns[month-1].sign}. ${compliments[day-1]} ${victimCardCompliments[year%20]} ${recommendations[(day*month)%30]} ${recommendations[(name.length)%20]}`
    console.log(text)
    document.getElementById('message').textContent=text
})