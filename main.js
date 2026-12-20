let button = document.getElementById("button");
let heightSlider = document.getElementById("height-slider");
let heightDisplay = document.getElementById("height-display");
let widthSlider = document.getElementById("width-slider");
let widthDisplay = document.getElementById("width-display");


// if there is a change in slider, update display & button
heightSlider.addEventListener('input', async () => {
    const height = Number(heightSlider.value);
    heightDisplay.textContent = height;
    button.style.height = `${height}px`;
})

// button width
widthSlider.addEventListener('input', async () => {
    const width = Number(widthSlider.value);
    widthDisplay.textContent = width;
    button.style.width = `${width}px`;
})