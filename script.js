
const slider = document.getElementById("size");
const sizelabel =document.getElementById("sizeLabel");
const area =document.getElementById("area");
const bigPizza = document.getElementById("bigPizza");
const oneBar = document.getElementById("oneBar");
const verdict = document.getElementById("verdict");
const twoArea = 2 * Math.PI * 5 * 5;
//run this function every time the user movrs the slider
slider.addEventListener("input",() =>{
    const radius =slider.value /2;
    //Update the diameter and rounded area 
    sizelabel.textContent = slider.value;
    area.textContent=Math.round(Math.PI*radius*radius);
    //resize the single pizza circle visually(1inch = 10 px)
    bigPizza.style.width = slider.value * 10 + "px";
    bigPizza.style.height = slider.value * 10 + "px";
    // calculate area of one pizza and update comparision bars
    const oneArea = Math.PI * radius * radius;
        oneBar.style.width = oneArea + "px";
    // compare areas and update verdict message    
    if (oneArea > twoArea) {
       verdict.textContent = "One pizza wins!";
    } else {
        verdict.textContent = "Two pizzas win!";
    }
});

