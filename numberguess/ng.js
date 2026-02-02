let minno = 1;
let maxno = 100;
let answer = Math.floor(Math.random() * (maxno - minno + 1)) + minno;

let attempts = 0;
let guess;
let running = true;

while (running) {
    guess = window.prompt(`guess a number between ${minno} and ${maxno}`)
    guess = Number(guess);
    console.log(guess);

    if (isNaN(guess)) {
        window.alert("please enter a number");
    }
    else if (guess < minno || guess > maxno) {
        window.alert(`please enter a number between ${minno} and ${maxno}`);
    }
    else {
        attempts++;
        if (guess < answer) {
            window.alert("guess higher");
        }
        else if (guess > answer) {
            window.alert("guess lower");
        }
        else {
            window.alert(`you guessed it in ${attempts} attempts`);
            running = false;
        }
    }
}
console.log(answer);