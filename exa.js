console.log("hello, world")

function checkAge(age) {
    if (age >= 18) { 
        console.log('You are an adult.');
    } else {
        console.log('No no no, you are not allowed.');
    }
}

// Call the function
checkAge(20);

function checkAge(age) {
    if (age >= 18) {
        return 'You are an adult.';
    } else {
        return 'No no no you are not alowed.';
    }
}

console.log(checkAge(20));