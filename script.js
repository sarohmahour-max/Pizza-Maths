const slider = document.getElementById("size");
const sizelabel =document.getElementById("sizeLabel");
const area =document.getElementById("area");

slider.addEventListener("input",() =>{
    const radius =slider.value /2;
    sizelabel.textContent = slider.value;
    area.textContent=Math.round(Math.PI*radius*radius);
});

