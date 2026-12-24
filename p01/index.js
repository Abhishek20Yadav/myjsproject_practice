const quotes = [
  "Small steps every day lead to big results.",
  "Start before you feel ready.",
  "Every bug you fix teaches you something new.",
  "Consistency beats intensity.",
  "Done is better than perfect.",
  "Your only competition is who you were yesterday.",
  "Hard things become easy with practice.",
  "Mistakes are proof that you are trying.",
  "Focus on progress, not perfection.",
  "A little learning every day adds up.",
  "Dream big, but start small.",
  "Patience turns effort into skill.",
  "Read the error before you blame the code.",
  "Discipline carries you when motivation fades.",
  "One problem at a time.",
  "The best way to learn is to build.",
  "Failure is a lesson, not the end.",
  "Stay curious and keep asking why.",
  "Rest if you must, but don't quit.",
  "Today's effort is tomorrow's confidence."
];
const button=document.querySelector("button");
const quote=document.querySelector("h1");

button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*20);
    quote.textContent=quotes[index];
})