function generateAdvice(){
    fetch("https://api.adviceslip.com/advice",{cache:"no-cache"})
    .then(res => res.json())
    .then(data => {
        
        document.getElementById("advice-id").textContent = data.slip.id;
        document.getElementById("text").textContent = `"${data.slip.advice}"`;
    })
}

generateAdvice();

const diceButton = document.getElementById("diceBtn");
diceButton.addEventListener("click", generateAdvice);