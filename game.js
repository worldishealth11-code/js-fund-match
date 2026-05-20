const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Random number between 1 and 10
const secretNumber =
Math.floor(Math.random() * 10) + 1;

function guessGame() {
    r1.question('Guess a number between 1 and 10: ', function(answer) {
        let guess = Number(answer);

        if (guess === secretNumber) {
            console.log('Correct! You win!');
            r1.close();
        } else if (guess < secretNumber) {
            console.log('Too low! Try again.');
            guessGame();
         } else {console.log('Too high! Try again.');
            guessGame();
        }
    });
}
guessGame();