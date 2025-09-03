
let randomNumber = Math.floor(Math.random() * 100) + 1;



const guesses = document.querySelector('.guesses');        
const lastResult = document.querySelector('.lastResult');  
const lowOrHi = document.querySelector('.lowOrHi');      
const attemptsLeft = document.querySelector('.attemptsLeft'); 
const guessSubmit = document.querySelector('.guessSubmit'); 
const guessField = document.querySelector('#guessField');  

let guessCount = 1;     
let maxAttempts = 10;   
let resetButton;       


const successSound = new Audio('sounds/success.mp3'); 
const failSound = new Audio('sounds/fail.mp3');     
const no = new Audio('sounds/no.mp3');
const NOZZZ = new Audio('sounds/NOZZZ.mp3')



function checkGuess() {
  let userGuess = Number(guessField.value); 


  userGuess = Number(userGuess); 


  if (userGuess < 1) {
    alert("الـرقـم يـجب أن يـكون 1 أو أكـبـر !! 🚫");
    guessField.value = "";
    guessField.focus();
      NOZZZ.play();
    return;
  }


  if (userGuess > 100) {
    alert("الـرقـم يـجب أن يـكون 100 أو أصـغـر !! 🚫");
    guessField.value = "";
    guessField.focus();
     NOZZZ.play();
    return;
       
  }



  if (guessCount === 1) {
    guesses.textContent = ' الـمـحـاولات الـسـابـقـة: ';
  }
  guesses.textContent += userGuess + '-';


  attemptsLeft.textContent = ` الـمـحـاولات الـمـتـبـقـيـة: ${maxAttempts - guessCount}`;


  if (userGuess === randomNumber) {
    lastResult.textContent = '🎉✨ مـبـروك لـقـد خـمّـنـت الـرقم الـصـحـيـح';
    lastResult.style.backgroundColor = 'green';
    lowOrHi.textContent = '';
    successSound.play(); 
    setGameOver();
  } 

  else if (guessCount === maxAttempts) {
    lastResult.textContent = ' 😕🚫 جـيـم اوفـر ! لـم تـنـجـح فـي الـتـخـمـيـن';
    lastResult.style.backgroundColor = 'darkred';
    no.play(); 
    setGameOver();
  } 

  else {
    lastResult.textContent = '❌ !!! خـطـأ ❌';
    lastResult.style.backgroundColor = 'red';
    failSound.play(); 
    if (userGuess < randomNumber) {
      lowOrHi.textContent = '📉 الـرقـم الـذي اخـتـرتـه أصـغـر مـن الـرقـم الـصـحـيـح';
    } else {
      lowOrHi.textContent = '📈 الـرقـم الـذي اخـتـرتـه أكـبـر مـن الـرقـم الـصـحـيـح';
    }
  }


  guessCount++;
  guessField.value = '';   
  guessField.focus();     
}


guessSubmit.addEventListener('click', checkGuess);


function setGameOver() {
  guessField.disabled = true;   
  guessSubmit.disabled = true;  
  resetButton = document.createElement('button'); 
  resetButton.textContent = '🚀🏃‍♂️ لـنـنـطـلـق مـن جـديـد';
  document.body.appendChild(resetButton); 
  resetButton.addEventListener('click', resetGame); 
}


function resetGame() {
  guessCount = 1; 


  const resetParas = document.querySelectorAll('.resultParas p');
  resetParas.forEach(p => p.textContent = '');


  resetButton.parentNode.removeChild(resetButton);


  guessField.disabled = false;
  guessSubmit.disabled = false;
  guessField.value = '';
  guessField.focus();

  lastResult.style.backgroundColor = 'transparent';


  randomNumber = Math.floor(Math.random() * 100) + 1;
}