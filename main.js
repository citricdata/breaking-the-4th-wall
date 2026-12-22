let button = document.getElementById("button");
let heightSlider = document.getElementById("height-slider");
let heightDisplay = document.getElementById("height-display");
let widthSlider = document.getElementById("width-slider");
let widthDisplay = document.getElementById("width-display");
let textInput = document.getElementById("text-input");

// stuff to run on load
resizeText(); // resize font size of text


// if there is a change in slider, update display & button
heightSlider.addEventListener('input', async () => {
    const height = Number(heightSlider.value);
    heightDisplay.value = height;
    button.style.height = `${height}px`;
    resizeText(); // adding this to every function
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
    resizeText();
});

// button width
widthSlider.addEventListener('input', async () => {
    const width = Number(widthSlider.value);
    widthDisplay.value = width;
    button.style.width = `${width}px`;
    resizeText();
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
    resizeText();  
});

// update text
textInput.addEventListener('input', async () => {
    // additional button, maybe
    if (textInput.value !== "") {
        button.textContent = textInput.value;
    } else {
        // avoid null, revert to base value
        button.textContent = "Click Me!";
    }
    resizeText();
});

// make text autofit inside the button, font size dynamic
// on stack overflow? not very helpful to what I'm looking for
// probably shrink font until text fits, binary search
function resizeText() {
    const minFont = 5;      // smallest allowed font size (px)
    const maxFont = 200;    // largest

    // garuntee that it's single line
    button.style.whiteSpace = "nowrap";

    // we have to account for the padding, as it shrinks up any usable space
    const style = getComputedStyle(button); // all final property values
    const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight); 
    const paddingY= parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const availableWidth = button.clientWidth - paddingX;
    const availableHeight = button.clientHeight - paddingY;

    // switch to let variables for inside the loop to change them
    let low = minFont;
    let high = maxFont;

    // binary search for the biggest font size that still fits
    // 
    while (low < high) {
        // find middle
        const mid = Math.ceil((low + high)/2);
        // try it on the button
        button.style.fontSize = `${mid}px`;

        // check
        const fits = button.scrollWidth - paddingX <= availableWidth && button.scrollHeight - paddingY <= availableHeight;

        if (fits) {
            // fits, we need to try something bigger now
            low = mid; 
        } else {
            // too big, try smaller
            high = mid - 1;
        }

        // loop keeps running until low and high are the same, that's our answer
    }

    button.style.fontSize = `${low}px`;
}