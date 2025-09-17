// script.js

// 1. SELECT the element we want to listen to (the button)
const buttonElement = document.getElementById('theButton');
// 2. SELECT the element we want to change (the body)
const bodyElement = document.body;
// 3. SELECT the element we want to update (the paragraph)
const textElement = document.querySelector('p'); // More powerful selector

// 4. DEFINE what we want to happen (the function)
function toggleLights() {
    // Check the current background color
    if (bodyElement.style.backgroundColor === 'black') {
        // If it's black, change it back to white
        bodyElement.style.backgroundColor = 'white';
        textElement.textContent = 'The light is ON';
        textElement.style.color = 'black'; // Change text color for visibility
        buttonElement.textContent = 'Turn Lights Off';
    } else {
        // If it's not black (it's white), change it to black
        bodyElement.style.backgroundColor = 'black';
        textElement.textContent = 'The light is OFF';
        textElement.style.color = 'white'; // Change text color for visibility
        buttonElement.textContent = 'Turn Lights On';
    }
}

// 5. LISTEN for a 'click' event on the button and RUN our function when it happens
buttonElement.addEventListener('click', toggleLights);