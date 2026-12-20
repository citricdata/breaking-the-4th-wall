let button = document.getElementById("button");
let heightSlider = document.getElementById("height-slider");
let heightDisplay = document.getElementById("height-display");
let widthSlider = document.getElementById("width-slider");
let widthDisplay = document.getElementById("width-display");
let textInput = document.getElementById("text-input");

// if there is a change in slider, update display & button
heightSlider.addEventListener('input', async () => {
    const height = Number(heightSlider.value);
    heightDisplay.textContent = height;
    button.style.height = `${height}px`;
});
// take input from height instead
heightDisplay.addEventListener('change', async () => {
    const heightRaw = Number(heightDisplay.value);
    // sanitize to limits
    if (heightRaw < Number(heightSlider.min)) heightDisplay.value = Number(heightSlider.min);
    if (heightRaw > Number(heightSlider.max)) heightDisplay.value = Number(heightSlider.max);
    let height = heightDisplay.value; // newly sanitized value in widthDisplay to update others
    heightSlider.value = height;
    button.style.height = `${height}px`;
});

// button width
widthSlider.addEventListener('input', async () => {
    const width = Number(widthSlider.value);
    widthDisplay.value = width;
    button.style.width = `${width}px`;
});
// take input from the display instead
widthDisplay.addEventListener('change', async () => {
    const widthRaw = Number(widthDisplay.value);
    // manage input so it stays within the values
    if (widthRaw < Number(widthSlider.min)) widthDisplay.value = Number(widthSlider.min);
    if (widthRaw > Number(widthSlider.max)) widthDisplay.value = Number(widthSlider.max);
    let width = widthDisplay.value;
    widthSlider.value = width;
    button.style.width = `${width}px`;    
});

// update text
textInput.addEventListener('change', async () => {
    // future: way to minimize text / autofit based on font size inside?
    // additional button, maybe
    if (textInput.value !== "") {
        button.textContent = textInput.value;
    } else {
        // avoid null, revert to base value
        button.textContent = "Click Me!";
    }    
});