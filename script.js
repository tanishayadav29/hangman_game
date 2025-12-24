const data = [
  { words:['red','orange','violet','blue','green'], hint:'Colour' },
  { words:['apple','banana','mango'], hint:'Fruit' },
  { words:['lion','tiger','zebra'], hint:'Animal' }
];

const pick = data[Math.floor(Math.random()*data.length)];
const word = pick.words[Math.floor(Math.random()*pick.words.length)];

let display = Array(word.length).fill('_');
let lives = 6;
let used = [];

const ctx = document.getElementById("hangman").getContext("2d");
const confetti = document.getElementById("confetti").getContext("2d");

document.getElementById("hintText").innerText = pick.hint;
updateWord(); updateLives(); createKeyboard(); drawStand();

/* GAME LOGIC */
function updateWord(){
  document.getElementById("wordDisplay").innerText = display.join(' ');
}
function updateLives(){
  document.getElementById("lives").innerHTML = '❤️'.repeat(lives);
}
function createKeyboard(){
  const kb = document.getElementById("keyboard");
  for(let i=65;i<=90;i++){
    const b=document.createElement("button");
    b.innerText=String.fromCharCode(i);
    b.onclick=()=>guess(b.innerText.toLowerCase(),b);
    kb.appendChild(b);
  }
}
function guess(l,btn){
  if(used.includes(l)){alert("Already used");return;}
  used.push(l);
  document.getElementById("usedLetters").innerText=used.join(', ');
  btn.disabled=true;

  if(word.includes(l)){
    word.split('').forEach((c,i)=>{if(c===l)display[i]=l});
    updateWord();
  } else {
    lives--; updateLives(); drawHangman();
  }
  check();
}
function check(){
  if(!display.includes('_')) win();
  if(lives===0) lose();
}

/* WIN / LOSE */
function win(){
  document.getElementById("resultBox").classList.remove("hidden");
  document.getElementById("resultText").innerText="YOU WON 🎉";
  document.getElementById("answerText").innerText="Word was: "+word;
  startConfetti();
}
function lose(){
  drawDeadFace();
  document.getElementById("resultBox").classList.remove("hidden");
  document.getElementById("resultText").innerText="YOU LOST 💀";
  document.getElementById("answerText").innerText="Word was: "+word;
}

/* DRAWINGS */
function drawStand(){
  ctx.lineWidth=8; ctx.strokeStyle="#64748b";
  ctx.beginPath(); ctx.moveTo(40,350); ctx.lineTo(280,350); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(90,350); ctx.lineTo(90,40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(90,40); ctx.lineTo(190,40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(190,40); ctx.lineTo(190,65); ctx.stroke();
}

function drawHangman(){
  ctx.strokeStyle="#facc15"; ctx.lineWidth=8;
  if(lives===5){ctx.beginPath();ctx.arc(190,100,30,0,Math.PI*2);ctx.stroke();}
  if(lives===4){ctx.beginPath();ctx.moveTo(190,130);ctx.lineTo(190,230);ctx.stroke();}
  if(lives===3){ctx.beginPath();ctx.moveTo(190,160);ctx.lineTo(140,200);ctx.stroke();}
  if(lives===2){ctx.beginPath();ctx.moveTo(190,160);ctx.lineTo(240,200);ctx.stroke();}
  if(lives===1){ctx.beginPath();ctx.moveTo(190,230);ctx.lineTo(150,290);ctx.stroke();}
  if(lives===0){ctx.beginPath();ctx.moveTo(190,230);ctx.lineTo(230,290);ctx.stroke();}
}

/* DEAD FACE */
function drawDeadFace(){
  ctx.strokeStyle="#ef4444";
  ctx.beginPath();ctx.moveTo(175,90);ctx.lineTo(185,100);ctx.moveTo(185,90);ctx.lineTo(175,100);ctx.stroke();
  ctx.beginPath();ctx.moveTo(195,90);ctx.lineTo(205,100);ctx.moveTo(205,90);ctx.lineTo(195,100);ctx.stroke();
}

/* CONFETTI */
let particles=[];
function startConfetti(){
  for(let i=0;i<150;i++){
    particles.push({
      x:Math.random()*innerWidth,
      y:Math.random()*innerHeight,
      r:Math.random()*6+2,
      d:Math.random()*5
    });
  }
  animateConfetti();
}
function animateConfetti(){
  confetti.clearRect(0,0,innerWidth,innerHeight);
  particles.forEach(p=>{
    confetti.fillStyle=`hsl(${Math.random()*360},100%,50%)`;
    confetti.beginPath();
    confetti.arc(p.x,p.y,p.r,0,Math.PI*2);
    confetti.fill();
    p.y+=p.d;
  });
  requestAnimationFrame(animateConfetti);
}

function restartGame(){location.reload();}
