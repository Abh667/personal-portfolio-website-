// Typing Effect
const text = ["Web Developer", "Frontend Designer", "Programmer", "Freelancer"];
let index = 0;
let charIndex = 0;

function typeEffect() {
    if (charIndex < text[index].length) {
        document.querySelector(".typing-text").innerHTML += text[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1000);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        const currentText = text[index].substring(0, charIndex - 1);
        document.querySelector(".typing-text").innerHTML = currentText;
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        index = (index + 1) % text.length;
        setTimeout(typeEffect, 300);
    }
}

document.addEventListener("DOMContentLoaded", typeEffect);
