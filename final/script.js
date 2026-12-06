const cards = document.querySelectorAll('.card');
const phoneDisplay = document.getElementById('phone-display');
//const messageDisplay = document.getElementById('message-display');
const keypad = document.getElementById('keypad');
const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const enterButton = document.getElementById('enter-btn');
//const digit = card.querySelector('.card-back').textContent;
const title = document.getElementById('hint');

let targetNumber = '';
let currentNumber = '';
let timeoutId = null;
let begun = false;
let entered = '';
let click = '';
let block = true;


// Shuffle the numbers array to randomize the keypad layout

    function shuffleNumbers() {
        const shuffled = [];
        const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
        for (let i = 0; i < 10; i++) {
            const shuffledNumber = numbers.splice(Math.floor(Math.random() * numbers.length), 1)[0];
            shuffled.push(shuffledNumber); 
        }   
        return shuffled;
    }

   
    // Press any key to flip cards for 1 second

    function showNumbers(){
        block = true;

            const shuffled = shuffleNumbers();
                cards.forEach(function(card, index) {
                    const cardBack = card.querySelector('.card-back');
                    cardBack.textContent = shuffled[index];
                    card.classList.add('flipped');
                });


     
                setTimeout(function(){
                    block = false;
                    cards.forEach(function(card){
                        card.classList.remove('flipped');
                        });
                    }, 2000);
                
                };
   

    document.addEventListener('keydown', function(event) {
        if (begun === false){
            begun = true;
            showNumbers();
        } else if(event.key === 'Delete' || event.key === 'Backspace'){
            currentNumber = currentNumber.slice(0, -1);
            phoneDisplay.textContent = currentNumber;
            enterButton.classList.remove('show')
            showNumbers();
            if(currentNumber.length === 0){
                phoneDisplay.textContent = ('phone #');
            } 
        }
    });

    cards.forEach(function(card){
        card.addEventListener('click', function(){
        if(block === true){
            return;
        };

        const digit = card.querySelector('.card-back').textContent;
        currentNumber = currentNumber + digit;
        phoneDisplay.textContent = currentNumber;

        if(currentNumber.length === 10){
            enterButton.classList.add('show');
        };

        if(currentNumber.length > 0){
            title.textContent = 'Press delete to reshuffle';
        }
    });
});