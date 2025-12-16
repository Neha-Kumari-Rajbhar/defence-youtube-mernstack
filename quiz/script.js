

const questions = [
  {
    id: 1,
    question: "Who is known as the 'God of Cricket'?",
    options: ["Ricky Ponting", "Sachin Tendulkar", "Brian Lara", "MS Dhoni"],
    answer: "Sachin Tendulkar"
  },
  {
    id: 2,
    question: "Which country won the first ever Cricket World Cup?",
    options: ["India", "Australia", "West Indies", "England"],
    answer: "West Indies"
  },
  {
    id: 3,
    question: "Who has the highest number of international centuries?",
    options: ["Virat Kohli", "Sachin Tendulkar", "Ricky Ponting", "Kumar Sangakkara"],
    answer: "Sachin Tendulkar"
  },
  {
    id: 4,
    question: "In which year did India win its first Cricket World Cup?",
    options: ["1983", "2003", "2011", "1996"],
    answer: "1983"
  },
  {
    id: 5,
    question: "Who is known as 'Captain Cool'?",
    options: ["MS Dhoni", "Rahul Dravid", "Eoin Morgan", "Kane Williamson"],
    answer: "MS Dhoni"
  },
  {
    id: 6,
    question: "Which bowler has taken the most wickets in Test cricket?",
    options: ["Shane Warne", "James Anderson", "Muttiah Muralitharan", "Anil Kumble"],
    answer: "Muttiah Muralitharan"
  },
  {
    id: 7,
    question: "Who scored the fastest T20 International century?",
    options: ["Rohit Sharma", "David Miller", "Chris Gayle", "Aaron Finch"],
    answer: "David Miller"
  },
  {
    id: 8,
    question: "Which Indian cricketer is known as 'The Wall'?",
    options: ["Sourav Ganguly", "Rahul Dravid", "Gautam Gambhir", "VVS Laxman"],
    answer: "Rahul Dravid"
  },
  {
    id: 9,
    question: "Who scored 264 runs in an ODI, the highest individual score?",
    options: ["Virat Kohli", "Chris Gayle", "Rohit Sharma", "Martin Guptill"],
    answer: "Rohit Sharma"
  },
  {
    id: 10,
    question: "Which country hosted the 2019 Cricket World Cup?",
    options: ["Australia", "England", "India", "South Africa"],
    answer: "England"
  },
  {
    id: 11,
    question: "Which country has won the most T20 World Cups?",
    options: ["India", "West Indies", "Australia", "Pakistan"],
    answer: "West Indies"
  },
  {
    id: 12,
    question: "Who is India's leading wicket-taker in Test cricket?",
    options: ["Jasprit Bumrah", "Anil Kumble", "Kapil Dev", "Harbhajan Singh"],
    answer: "Anil Kumble"
  },
  {
    id: 13,
    question: "Which cricketer is known as 'Universe Boss'?",
    options: ["Andre Russell", "Chris Gayle", "Kieron Pollard", "Brendon McCullum"],
    answer: "Chris Gayle"
  },
  {
    id: 14,
    question: "Who won the IPL 2024 season?",
    options: ["KKR", "CSK", "MI", "RCB"],
    answer: "KKR"
  },
  {
    id: 15,
    question: "Which Indian bowler took a hat-trick in the 2019 World Cup?",
    options: ["Bhuvneshwar Kumar", "Mohammed Shami", "Jasprit Bumrah", "Hardik Pandya"],
    answer: "Mohammed Shami"
  },
  {
    id: 16,
    question: "Who won the 2011 Cricket World Cup?",
    options: ["India", "Sri Lanka", "Australia", "England"],
    answer: "India"
  },
  {
    id: 17,
    question: "Who has the fastest ODI double century?",
    options: ["Rohit Sharma", "Chris Gayle", "Martin Guptill", "Ishan Kishan"],
    answer: "Ishan Kishan"
  },
  {
    id: 18,
    question: "Which cricket ground is known as 'Home of Cricket'?",
    options: ["Melbourne Cricket Ground", "Eden Gardens", "Lord's", "The Oval"],
    answer: "Lord's"
  },
  {
    id: 19,
    question: "Who was the first Indian to score a triple century in Tests?",
    options: ["Virender Sehwag", "Sunil Gavaskar", "Sachin Tendulkar", "Rahul Dravid"],
    answer: "Virender Sehwag"
  },
  {
    id: 20,
    question: "Who is the only batsman to score 100 international centuries?",
    options: ["Virat Kohli", "Sachin Tendulkar", "Ricky Ponting", "Kumar Sangakkara"],
    answer: "Sachin Tendulkar"
  },
  
  // -------------------------------------------------
  // I will continue adding the remaining 80 questions
  // -------------------------------------------------

  {
    id: 21,
    question: "Which team won the first T20 World Cup in 2007?",
    options: ["India", "Pakistan", "Australia", "West Indies"],
    answer: "India"
  },
  {
    id: 22,
    question: "Who holds the record for the fastest ODI century?",
    options: ["AB de Villiers", "Corey Anderson", "Shahid Afridi", "Glenn Maxwell"],
    answer: "AB de Villiers"
  },
  {
    id: 23,
    question: "Which bowler delivered the first-ever hat-trick in IPL?",
    options: ["Lakshmipathy Balaji", "Amit Mishra", "Yuvraj Singh", "Sunil Narine"],
    answer: "Lakshmipathy Balaji"
  },
  {
    id: 24,
    question: "Who hit six sixes in an over in T20 World Cup 2007?",
    options: ["Chris Gayle", "Yuvraj Singh", "MS Dhoni", "Adam Gilchrist"],
    answer: "Yuvraj Singh"
  },
  {
    id: 25,
    question: "Who won the ICC Test Championship mace in 2021?",
    options: ["New Zealand", "India", "Australia", "England"],
    answer: "New Zealand"
  },
  {
    id: 26,
    question: "Who was the first captain of the Indian cricket team?",
    options: ["Lala Amarnath", "C. K. Nayudu", "Vijay Hazare", "Nawab Pataudi"],
    answer: "C. K. Nayudu"
  },
  {
    id: 27,
    question: "Which cricketer has scored the most runs in IPL history?",
    options: ["Virat Kohli", "Rohit Sharma", "Suresh Raina", "David Warner"],
    answer: "Virat Kohli"
  },
  {
    id: 28,
    question: "Who bowled the fastest recorded ball in cricket?",
    options: ["Shoaib Akhtar", "Brett Lee", "Shaun Tait", "Jofra Archer"],
    answer: "Shoaib Akhtar"
  },
  {
    id: 29,
    question: "Which country won the 2023 Cricket World Cup?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "Australia"
  },
  {
    id: 30,
    question: "Which player has hit the most sixes in international cricket?",
    options: ["Chris Gayle", "Rohit Sharma", "AB de Villiers", "MS Dhoni"],
    answer: "Rohit Sharma"
  },

  // Continue…

  {
    id: 31,
    question: "Who is called the 'Hitman' of Indian cricket?",
    options: ["Shikhar Dhawan", "Rohit Sharma", "Hardik Pandya", "Yuvraj Singh"],
    answer: "Rohit Sharma"
  },
  {
    id: 32,
    question: "Which bowler took 10 wickets in a Test innings in 2021?",
    options: ["Ajaz Patel", "Ravichandran Ashwin", "James Anderson", "Pat Cummins"],
    answer: "Ajaz Patel"
  },
  {
    id: 33,
    question: "Who was the first batsman to score a double century in ODI?",
    options: ["Sachin Tendulkar", "Virender Sehwag", "Chris Gayle", "Rohit Sharma"],
    answer: "Sachin Tendulkar"
  },
  {
    id: 34,
    question: "Which country did India defeat in the 2011 WC final?",
    options: ["Pakistan", "Sri Lanka", "Australia", "England"],
    answer: "Sri Lanka"
  },
  {
    id: 35,
    question: "Who is the only bowler to take 4 consecutive wickets in 4 balls in T20Is?",
    options: ["Lasith Malinga", "Rashid Khan", "Jason Holder", "Shaheen Afridi"],
    answer: "Rashid Khan"
  },
  {
    id: 36,
    question: "Who is the first Indian woman to score a Test double century?",
    options: ["Mithali Raj", "Harmanpreet Kaur", "Smriti Mandhana", "Shafali Verma"],
    answer: "Mithali Raj"
  },
  {
    id: 37,
    question: "Which team has the most IPL titles?",
    options: ["CSK", "MI", "KKR", "SRH"],
    answer: "MI"
  },
  {
    id: 38,
    question: "Who bowled the first ball in the history of IPL?",
    options: ["Praveen Kumar", "Glenn McGrath", "Zaheer Khan", "RP Singh"],
    answer: "Praveen Kumar"
  },
  {
    id: 39,
    question: "Which cricketer is known as 'Mr. 360'?",
    options: ["Glenn Maxwell", "Suryakumar Yadav", "AB de Villiers", "Jos Buttler"],
    answer: "AB de Villiers"
  },
  {
    id: 40,
    question: "Who scored 175* for RCB in IPL 2013?",
    options: ["Shane Watson", "AB de Villiers", "Chris Gayle", "Virat Kohli"],
    answer: "Chris Gayle"
  },

  // Continue…

  {
    id: 41,
    question: "Which Indian captain won the 2002 NatWest Trophy?",
    options: ["Sourav Ganguly", "Rahul Dravid", "MS Dhoni", "Sachin Tendulkar"],
    answer: "Sourav Ganguly"
  },
  {
    id: 42,
    question: "Who is the youngest player to score an IPL fifty?",
    options: ["Riyan Parag", "Sarfaraz Khan", "Shafali Verma", "Prithvi Shaw"],
    answer: "Prithvi Shaw"
  },
  {
    id: 43,
    question: "Which Indian pacer is known as the 'Yorker King'?",
    options: ["Mohammed Shami", "Jasprit Bumrah", "Ishant Sharma", "Umesh Yadav"],
    answer: "Jasprit Bumrah"
  },
  {
    id: 44,
    question: "Which country won the 2003 ICC World Cup?",
    options: ["India", "Australia", "Pakistan", "South Africa"],
    answer: "Australia"
  },
  {
    id: 45,
    question: "Who scored the first century in IPL history?",
    options: ["Brendon McCullum", "Adam Gilchrist", "David Warner", "Sachin Tendulkar"],
    answer: "Brendon McCullum"
  },
  {
    id: 46,
    question: "Who is the captain of the Indian Test team as of 2024?",
    options: ["Rohit Sharma", "KL Rahul", "Virat Kohli", "Ravindra Jadeja"],
    answer: "Rohit Sharma"
  },
  {
    id: 47,
    question: "Which cricketer has bowled the most dot balls in IPL?",
    options: ["Sunil Narine", "Harbhajan Singh", "Bhuvneshwar Kumar", "Jasprit Bumrah"],
    answer: "Bhuvneshwar Kumar"
  },
  {
    id: 48,
    question: "Who won the Orange Cap in IPL 2023?",
    options: ["Faf du Plessis", "Shubman Gill", "Ruturaj Gaikwad", "Jos Buttler"],
    answer: "Shubman Gill"
  },
  {
    id: 49,
    question: "Which cricketer is known as 'The Finisher'?",
    options: ["Yuvraj Singh", "MS Dhoni", "Hardik Pandya", "Ben Stokes"],
    answer: "MS Dhoni"
  },
  {
    id: 50,
    question: "Who holds the record for most Test runs by an Indian?",
    options: ["Sunil Gavaskar", "Sachin Tendulkar", "Rahul Dravid", "Virat Kohli"],
    answer: "Sachin Tendulkar"
  },

  // Continue...

  {
    id: 51,
    question: "Which player took 8/15 in a T20I match?",
    options: ["Deepak Chahar", "Ajantha Mendis", "Rashid Khan", "Wanindu Hasaranga"],
    answer: "Deepak Chahar"
  },
  {
    id: 52,
    question: "Who won the first Border-Gavaskar Trophy?",
    options: ["India", "Australia", "Draw", "Not Played"],
    answer: "Australia"
  },
  {
    id: 53,
    question: "What is the maximum number of overs per bowler in ODI cricket?",
    options: ["5", "10", "8", "6"],
    answer: "10"
  },
  {
    id: 54,
    question: "Who scored 5 centuries in a single World Cup?",
    options: ["Chris Gayle", "Kane Williamson", "Rohit Sharma", "David Warner"],
    answer: "Rohit Sharma"
  },
  {
    id: 55,
    question: "Who was the Man of the Match in the 2011 WC Final?",
    options: ["Gautam Gambhir", "MS Dhoni", "Yuvraj Singh", "Lasith Malinga"],
    answer: "MS Dhoni"
  },
  {
    id: 56,
    question: "Which Indian has the most ODI wickets?",
    options: ["Zaheer Khan", "Anil Kumble", "Harbhajan Singh", "Kapil Dev"],
    answer: "Anil Kumble"
  },
  {
    id: 57,
    question: "Who is called 'The Run Machine'?",
    options: ["Virat Kohli", "Joe Root", "Babar Azam", "Rohit Sharma"],
    answer: "Virat Kohli"
  },
  {
    id: 58,
    question: "Who is the current BCCI president as of 2024?",
    options: ["Sourav Ganguly", "Roger Binny", "Jay Shah", "Anil Kumble"],
    answer: "Roger Binny"
  },
  {
    id: 59,
    question: "Which Sri Lankan bowler is famous for the 'sling action'?",
    options: ["Chaminda Vaas", "Lasith Malinga", "Muttiah Muralitharan", "Wanindu Hasaranga"],
    answer: "Lasith Malinga"
  },
  {
    id: 60,
    question: "Which team has the lowest total in Test cricket?",
    options: ["Australia", "India", "New Zealand", "South Africa"],
    answer: "New Zealand"
  },

  // Continue...

  {
    id: 61,
    question: "Who has won the most ICC trophies as a captain?",
    options: ["MS Dhoni", "Ricky Ponting", "Clive Lloyd", "Eoin Morgan"],
    answer: "MS Dhoni"
  },
  {
    id: 62,
    question: "Which Indian player hit six sixes in an over in domestic cricket?",
    options: ["Ruturaj Gaikwad", "Yuvraj Singh", "Ravi Shastri", "Shivam Dube"],
    answer: "Ruturaj Gaikwad"
  },
  {
    id: 63,
    question: "Which country's team is known as the Proteas?",
    options: ["South Africa", "New Zealand", "England", "Bangladesh"],
    answer: "South Africa"
  },
  {
    id: 64,
    question: "Who scored the first T20I century?",
    options: ["Chris Gayle", "Brendon McCullum", "Suresh Raina", "Aaron Finch"],
    answer: "Chris Gayle"
  },
  {
    id: 65,
    question: "Who won the ICC Women's World Cup 2022?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "Australia"
  },
  {
    id: 66,
    question: "Who holds the record for most Test centuries by an Indian?",
    options: ["Sunil Gavaskar", "Virat Kohli", "Sachin Tendulkar", "Rahul Dravid"],
    answer: "Sachin Tendulkar"
  },
  {
    id: 67,
    question: "Which country won the ICC Champions Trophy 2013?",
    options: ["India", "England", "South Africa", "Australia"],
    answer: "India"
  },
  {
    id: 68,
    question: "Which bowler is known for the 'Doosra' delivery?",
    options: ["Muttiah Muralitharan", "Harbhajan Singh", "Saqlain Mushtaq", "Shane Warne"],
    answer: "Saqlain Mushtaq"
  },
  {
    id: 69,
    question: "Which team did India beat in the 2007 T20 WC final?",
    options: ["Pakistan", "Australia", "Sri Lanka", "South Africa"],
    answer: "Pakistan"
  },
  {
    id: 70,
    question: "Who won the Purple Cap in IPL 2020?",
    options: ["Kagiso Rabada", "Jasprit Bumrah", "Yuzvendra Chahal", "Sunil Narine"],
    answer: "Kagiso Rabada"
  },

  // Continue...

  {
    id: 71,
    question: "Which batsman scored 309* on his Test debut?",
    options: ["Shikhar Dhawan", "Brian Lara", "Karun Nair", "Brendon McCullum"],
    answer: "Karun Nair"
  },
  {
    id: 72,
    question: "Who bowled the 'ball of the century'?",
    options: ["James Anderson", "Shane Warne", "Mitchell Starc", "Stuart Broad"],
    answer: "Shane Warne"
  },
  {
    id: 73,
    question: "Which Indian cricketer is known as 'Dada'?",
    options: ["Sachin Tendulkar", "Rahul Dravid", "Sourav Ganguly", "Virender Sehwag"],
    answer: "Sourav Ganguly"
  },
  {
    id: 74,
    question: "Which team won the first IPL tournament?",
    options: ["CSK", "RR", "MI", "RCB"],
    answer: "RR"
  },
  {
    id: 75,
    question: "Which batsman has the highest batting average in Tests?",
    options: ["Steve Smith", "Sachin Tendulkar", "Don Bradman", "Virat Kohli"],
    answer: "Don Bradman"
  },
  {
    id: 76,
    question: "Who holds the record for most dismissals as a wicketkeeper?",
    options: ["Adam Gilchrist", "Kumar Sangakkara", "Mark Boucher", "MS Dhoni"],
    answer: "Mark Boucher"
  },
  {
    id: 77,
    question: "Which team won the 2015 Cricket World Cup?",
    options: ["India", "New Zealand", "Australia", "South Africa"],
    answer: "Australia"
  },
  {
    id: 78,
    question: "Who is the first batsman to score 10,000 runs in ODI cricket?",
    options: ["Sachin Tendulkar", "Brian Lara", "Ricky Ponting", "Sunil Gavaskar"],
    answer: "Sachin Tendulkar"
  },
  {
    id: 79,
    question: "Which country is the inventor of cricket?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "England"
  },
  {
    id: 80,
    question: "Who is the leading run-scorer in T20 Internationals?",
    options: ["Rohit Sharma", "Virat Kohli", "Babar Azam", "David Warner"],
    answer: "Virat Kohli"
  },

  // Continue...

  {
    id: 81,
    question: "Which Indian bowler has the best bowling figures in ODIs?",
    options: ["Anil Kumble", "Javagal Srinath", "Stuart Binny", "Mohammed Shami"],
    answer: "Stuart Binny"
  },
  {
    id: 82,
    question: "Who is the first Indian to take a T20I hat-trick?",
    options: ["Harbhajan Singh", "Deepak Chahar", "Yuzvendra Chahal", "Bhuvneshwar Kumar"],
    answer: "Harbhajan Singh"
  },
  {
    id: 83,
    question: "Which country won the 1999 Cricket World Cup?",
    options: ["Australia", "Pakistan", "India", "South Africa"],
    answer: "Australia"
  },
  {
    id: 84,
    question: "Who scored 278* in Tests, the highest by an Indian wicketkeeper?",
    options: ["MS Dhoni", "Wriddhiman Saha", "Rishabh Pant", "KL Rahul"],
    answer: "MS Dhoni"
  },
  {
    id: 85,
    question: "Which bowler has bowled the most maiden overs in ODI history?",
    options: ["Glenn McGrath", "Kapil Dev", "Shaun Pollock", "Muttiah Muralitharan"],
    answer: "Shaun Pollock"
  },
  {
    id: 86,
    question: "Who won the ICC Women's T20 World Cup 2020?",
    options: ["Australia", "India", "England", "New Zealand"],
    answer: "Australia"
  },
  {
    id: 87,
    question: "Which Indian batsman scored 82* in the 2007 T20 WC final?",
    options: ["Gautam Gambhir", "MS Dhoni", "Yuvraj Singh", "Rohit Sharma"],
    answer: "Gautam Gambhir"
  },
  {
    id: 88,
    question: "Which cricketer has the most ducks in international cricket?",
    options: ["Mahela Jayawardene", "Stuart Broad", "Sanath Jayasuriya", "Muttiah Muralitharan"],
    answer: "Muttiah Muralitharan"
  },
  {
    id: 89,
    question: "Who holds the record for fastest 50 in T20Is?",
    options: ["KL Rahul", "Yuvraj Singh", "Chris Gayle", "Rohit Sharma"],
    answer: "Yuvraj Singh"
  },
  {
    id: 90,
    question: "Which player has taken the most catches in Test cricket?",
    options: ["Rahul Dravid", "Ricky Ponting", "Steve Smith", "Jacques Kallis"],
    answer: "Rahul Dravid"
  },

  // Continue...

  {
    id: 91,
    question: "Who won the ICC Test Championship mace in 2023?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "Australia"
  },
  {
    id: 92,
    question: "Which Indian bowler took 6/7 in U19 World Cup 2018?",
    options: ["Shivam Mavi", "Kamlesh Nagarkoti", "Anukul Roy", "Ravi Bishnoi"],
    answer: "Anukul Roy"
  },
  {
    id: 93,
    question: "Which cricketer hit the longest six (158 meters)?",
    options: ["Chris Gayle", "Martin Guptill", "Shahid Afridi", "Brett Lee"],
    answer: "Shahid Afridi"
  },
  {
    id: 94,
    question: "Which team won the Asia Cup 2023?",
    options: ["India", "Sri Lanka", "Pakistan", "Bangladesh"],
    answer: "India"
  },
  {
    id: 95,
    question: "Which bowler took the first hat-trick in World Cup history?",
    options: ["Chetan Sharma", "Kapil Dev", "Wasim Akram", "Glenn McGrath"],
    answer: "Chetan Sharma"
  },
  {
    id: 96,
    question: "Who scored 319, the highest Test score by an Indian?",
    options: ["VVS Laxman", "Rahul Dravid", "Virender Sehwag", "Rohit Sharma"],
    answer: "Virender Sehwag"
  },
  {
    id: 97,
    question: "Which player scored 45 runs in one over?",
    options: ["Ravi Shastri", "Yuvraj Singh", "Brian Lara", "Herschelle Gibbs"],
    answer: "Brian Lara"
  },
  {
    id: 98,
    question: "Who is the only bowler to take 800 Test wickets?",
    options: ["Shane Warne", "James Anderson", "Anil Kumble", "Muttiah Muralitharan"],
    answer: "Muttiah Muralitharan"
  },
  {
    id: 99,
    question: "Which country won the 2007 Cricket World Cup?",
    options: ["India", "South Africa", "Australia", "Sri Lanka"],
    answer: "Australia"
  },
  {
    id: 100,
    question: "Who scored the first century in T20 Internationals?",
    options: ["Chris Gayle", "Brendon McCullum", "Aaron Finch", "Suresh Raina"],
    answer: "Chris Gayle"
  }
];

const main=document.getElementById('main')
const form=document.querySelector('form')
const quest=document.getElementById('questCont')
const btn=document.getElementById('btn')

let selectedQuestions = [];
// select rendom 10 questions
function getQuestions(){
  let quiz = new Set()
  
  while(quiz.size<10){
    // console.log("hii")
    const index=Math.floor(Math.random()*questions.length)
    const containt=document.createElement("div")
    const questionLabel=document.createElement("p")

    
    questionLabel.textContent=questions[index].question
    questionLabel.style.fontSize='1.5rem'
    questionLabel.style.color='rgb(152, 191, 75)'
    questionLabel.style.fontWeight='900'
    questionLabel.style.paddingBottom='0.5rem'
    questionLabel.style.paddingTop='0.3rem'
    containt.appendChild(questionLabel)
    // console.log(containt)
    //option
    questions[index].options.forEach(element => {
      const label=document.createElement("label")
      const input=document.createElement("input")

      input.type='radio'
      input.name=`Q+${index}`
      input.value=element
      
      label.appendChild(input)
      label.appendChild(document.createTextNode(element))
      
      // console.log(label)
      // console.log(element)

      containt.appendChild(label)
      containt.appendChild(document.createElement('br'))
    });
    // console.log(label)
    // containt.append(label)
      // console.log(containt)
    containt.appendChild(document.createElement('br'))
    quest.append(containt)
    // console.log(index)
    // quiz.add(questions[index])
    quiz.add(index);
    selectedQuestions.push(index);
    
  }
  // console.log(quiz)
  return quiz
}

// const questDisplay=getQuestions()
// const stat

getQuestions()

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    let score=0
    selectedQuestions.forEach((element)=>{
      const selected = document.querySelector(`input[name="Q+${element}"]:checked`);

      console.log("Selected value :",selected?.value);
      console.log("Right value :",questions[element].answer)

      if(selected && selected.value==questions[element].answer){
        score++
      }
    })
    
document.getElementById('result').textContent=`Result : ${score}/10`

})