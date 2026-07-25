let incrementCount = 0;
let decrementCount = 0;

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function updateButtons() {
    incrementBtn.innerText = "Increment : " + incrementCount;
    decrementBtn.innerText = "Decrement : " + decrementCount;
}

updateButtons();

incrementBtn.addEventListener("click", function () {
    incrementCount++;
    updateButtons();
});

decrementBtn.addEventListener("click", function () {
    decrementCount--;
    updateButtons();
});

resetBtn.addEventListener("click", function () {
    incrementCount = 0;
    decrementCount = 0;
    updateButtons();
});