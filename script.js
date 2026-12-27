const slider = document.getElementById("size");
const sizelabel =document.getElementById("sizeLabel");
const area =document.getElementById("area");
const bigPizza = document.getElementById("bigPizza");
const oneBar = document.getElementById("oneBar");
const verdict = document.getElementById("verdict");
const twoArea = 2 * Math.PI * 5 * 5;

slider.addEventListener("input",() =>{
    const radius =slider.value /2;
    sizelabel.textContent = slider.value;
    area.textContent=Math.round(Math.PI*radius*radius);
    bigPizza.style.width = slider.value * 10 + "px";
    bigPizza.style.height = slider.value * 10 + "px";
    const oneArea = Math.PI * radius * radius;
        oneBar.style.width = oneArea + "px";
    if (oneArea > twoArea) {
       verdict.textContent = "One pizza wins!";
    } else {
        verdict.textContent = "Two pizzas win!";
    }
});

