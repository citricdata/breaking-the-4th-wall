let button = document.getElementById("button"); // the holy button
let heightSlider = document.getElementById("height-slider");
let heightDisplay = document.getElementById("height-display");
let widthSlider = document.getElementById("width-slider");
let widthDisplay = document.getElementById("width-display");
let textInput = document.getElementById("text-input");

// do all the page title animations
/*
    cracked button idea:
    first click: shows the health bar with 9/10 next to it
    when health becomes 6/10, show first cracked type & "Ouch!"
    when health becomes 3/10 show second cracked type & "Stop!"
    if health = 0, then show both cracked types combined and "You Broke It..."
    Click again, restores to zero
*/
let titleButton = document.getElementById("title-button");
let titleGroup = document.querySelector(".title-group");
let healthFill = document.getElementById("health-fill");
let crack1 = document.getElementById("crack-1");
let crack2 = document.getElementById("crack-2");

let health = 10;

// function to draw what the current health looks like
function showHealth() {
    healthFill.style.width = `${health * 10}%`;
    titleGroup.classList.toggle("damaged", health < 10);
    crack1.classList.toggle("show", health <= 6);
    crack2.classList.toggle("show", health <= 3);
}

let fixing = false; // if currently fixing or not

titleButton.addEventListener('click', async () => {

    if (fixing) return; //ignore clicks that are mid-repair
    
    if (health === 0) {
        fixing = true;
        health = 10;
        titleButton.textContent = "Fixing...";
        crack1.classList.remove("show");
        crack2.classList.remove("show");

        // slow refill from 0% to 100% while bar is visible
        healthFill.style.transition = "width .5s linear";
        healthFill.style.width = "100%";
        await new Promise(resolve => setTimeout(resolve, 500));

        healthFill.style.transition = ""; // back to normal css transition

        showHealth(); // full health, hides the bar

        // async so it says "Back to Normal" for .5 sec before returning
        titleButton.textContent = "Button Button";
        fixing = false;
        return; // end here
    }

    health--;
    showHealth();

    if (health === 6) titleButton.textContent = "Ouch!";
    if (health === 3) titleButton.textContent = "Stop!";
    if (health === 0) titleButton.textContent = "You Broke It...";
});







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
    // save to storage -- not needed now due to controls functions
    // button.settings.width = width;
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
    button.style.whiteSpace = "wrap";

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


// shadow functionalities all variables
let shadowCheckbox = document.getElementById("shadow-checkbox");
let shadowXOffsetSlider = document.getElementById("shadow-x-offset-slider");
let shadowXOffsetDisplay = document.getElementById("shadow-x-offset-display");
let shadowYOffsetSlider = document.getElementById("shadow-y-offset-slider");
let shadowYOffsetDisplay = document.getElementById("shadow-y-offset-display");
let shadowBlurRadiusSlider = document.getElementById("shadow-blur-radius-slider");
let shadowBlurRadiusDisplay = document.getElementById("shadow-blur-radius-display");
let shadowColorPicker = document.getElementById("shadow-color");
let shadowColorPickerLabel = document.getElementById("shadow-color-label");

// sync the intiial state
button.classList.toggle("shadow-off", !shadowCheckbox.checked);
// event listener
shadowCheckbox.addEventListener('change', () => {
    button.classList.toggle("shadow-off", !shadowCheckbox.checked);
});
// future controls function
function setShadowVars(name, value) {
    button.style.setProperty(name, value);
}

// shadow x offset
shadowXOffsetSlider.addEventListener('input', () => {
    const val = Number(shadowXOffsetSlider.value);
    // update the display and shadow
    shadowXOffsetDisplay.value = val;
    setShadowVars("--x-offset", `${val}px`);
});
shadowXOffsetDisplay.addEventListener('change', () => {
    const rawVal = Number(shadowXOffsetDisplay.value);
    if (rawVal > Number(shadowXOffsetSlider.max)) shadowXOffsetDisplay.value = Number(shadowXOffsetSlider.max);
    if (rawVal < Number(shadowXOffsetSlider.min)) shadowXOffsetDisplay.value = Number(shadowXOffsetSlider.min);
    const val = Number(shadowXOffsetDisplay.value);
    // update slider & shadow
    shadowXOffsetSlider.value = val;
    setShadowVars("--x-offset", `${val}px`);
});

// shadow y offset
// note: it is different. y offset is positive in the down direction. let's reverse, multiply by -1.
// essentially we multiply the value by -1 before making the change
shadowYOffsetSlider.addEventListener('input', () => {
    const val = Number(shadowYOffsetSlider.value);
    // update
    shadowYOffsetDisplay.value = val;
    // mult by -1 for real change
    setShadowVars("--y-offset", `${val * -1}px`);
});
shadowYOffsetDisplay.addEventListener('change', () => {
    const rawVal = Number(shadowYOffsetDisplay.value);
    // establish bounds
    if (rawVal > Number(shadowYOffsetSlider.max)) shadowYOffsetDisplay.value = Number(shadowYOffsetSlider.max);
    if (rawVal < Number(shadowYOffsetSlider.min)) shadowYOffsetDisplay.value = Number(shadowYOffsetSlider.min);
    const val = Number(shadowYOffsetDisplay.value);
    // update
    shadowYOffsetSlider.value = val;
    setShadowVars("--y-offset", `${val * -1}px`);
});

function updateButtonScaleFromBlur(blurRadius) {
    // higher blur = greater scale transformation
    const rawScale = 1.0 - blurRadius*.005;
    // clamp it so it can't go too far
    const finalScale = Math.max(.8, Math.min(rawScale, 1.0));
    // apply this to the button
    button.style.setProperty("--blur-scale", finalScale); 
}
// call at the start
updateButtonScaleFromBlur(Number(shadowBlurRadiusSlider.value));

// shadow blur radius
shadowBlurRadiusSlider.addEventListener('input', () => {
    const val = Number(shadowBlurRadiusSlider.value);
    shadowBlurRadiusDisplay.value = val;
    setShadowVars("--blur-radius", `${val}px`);
    // update button scale for transformation
    updateButtonScaleFromBlur(val);
});
shadowBlurRadiusDisplay.addEventListener('change', () => {
    const rawVal = Number(shadowBlurRadiusDisplay.value);
    if (rawVal > Number(shadowBlurRadiusSlider.max)) shadowBlurRadiusDisplay.value = Number(shadowBlurRadiusSlider.max);
    if (rawVal < Number(shadowBlurRadiusSlider.min)) shadowBlurRadiusDisplay.value = Number(shadowBlurRadiusSlider.min);
    const val = Number(shadowBlurRadiusDisplay.value);
    // update
    shadowBlurRadiusSlider.value = val;
    setShadowVars("--blur-radius", `${val}px`);
    // update button scale
    updateButtonScaleFromBlur(val);
});

// shadow color: using the html native color picker
// input is live, change isn't
shadowColorPicker.addEventListener('input', () => {
    const val = shadowColorPicker.value;
    // change the shadow
    setShadowVars("--color", val);
    shadowColorPickerLabel.textContent = val;
});


// column 2
// variables
let colorPicker = document.getElementById("color");
let colorPickerLabel = document.getElementById("color-label");
let borderColorPicker = document.getElementById("border-color");
let borderColorPickerLabel = document.getElementById("border-color-label");
let borderWidthSlider = document.getElementById("border-width-slider");
let borderWidthDisplay = document.getElementById("border-width-display");
let borderRadiusSlider = document.getElementById("border-radius-slider");
let borderRadiusDisplay = document.getElementById("border-radius-display");
let hoverColorPicker = document.getElementById("hover-color");
let hoverColorPickerLabel = document.getElementById("hover-color-label");

// color picker (background color duh)
colorPicker.addEventListener("input", () => {
    const val = colorPicker.value;
    // change color of button
    button.style.backgroundColor = val;
    colorPickerLabel.textContent = val;
});

/* gradient stuff special tech */
let gradientCheckbox = document.getElementById("gradient-color-checkbox");
let gradientTypePicker = document.getElementById("gradient-type-picker");
// special degree option, only available for linear gradient
let linGradientDegreeInput = document.getElementById("lin-gradient-value");
let linGradientDegreeLabel = document.getElementById("lin-gradient-label");
// radial gradient stuff
let radTypePicker = document.getElementById("rad-type-picker");

let gradientColorPicker1 = document.getElementById("gradient-color-1");
let gradientColorLabel1 = document.getElementById("gradient-color-label-1");
let gradientColorPicker2 = document.getElementById("gradient-color-2");
let gradientColorLabel2 = document.getElementById("gradient-color-label-2");
// let [gradientColorHex1, gradientColorHex2] = "#ffffff"; // storage for the hexes
let gradientColorHex1 = "#ffffff";
let gradientColorHex2 = "#ffffff";

// fill up our gradientTypePicker list
const gradientTypes = ["Linear", "Radial", "Conic"];
// loop through each to add to the dropdown
gradientTypes.forEach(type => {
    const option = new Option(type);
    gradientTypePicker.add(option);
});

// radial type picker
const gradientRadTypes = ["Ellipse", "Circle"];
// loop through each
gradientRadTypes.forEach(type => {
    const option = new Option(type);
    radTypePicker.add(option);
})

// listener for the gradient type, along with our variable for it
let gradientType = "linear-gradient";
// variable for the degree
// works for conic degree too
let linconGradientDegree = 0;
gradientTypePicker.addEventListener("change", () => {
    syncGradient();
    const raw = gradientTypePicker.value;

    // show only the extra control, simplified
    linGradientDegreeInput.hidden = raw === "Radial";
    linGradientDegreeLabel.hidden = raw === "Radial";
    radTypePicker.hidden = raw !== "Radial";

    // always remember choice, simpler way to transform
    gradientType = `${raw.toLowerCase()}-gradient`;

    if (gradientCheckbox.checked) setGradient();
    
    /*
    OLD CODE WHICH I DECIDED TO SCRATCH AND CLEAN UP

    // hide stuff regardless of checkbox or not
    let raw = gradientTypePicker.value;
    linGradientDegreeInput.hidden = true;
    linGradientDegreeLabel.hidden = true;
    radTypePicker.hidden = true;
    if (raw === "Linear") {
        linGradientDegreeInput.hidden = false;
        linGradientDegreeLabel.hidden = false;
        radTypePicker.hidden = true;
    } else if (raw === "Radial") {
        radTypePicker.hidden = false;
        linGradientDegreeInput.hidden = true;
        linGradientDegreeLabel.hidden = true;
    }

    if (gradientCheckbox.checked) {
        
        if (raw === "Linear") {
            gradientType = "linear-gradient";
            
            // get degree & clamp between 0 and 360
            const rawDeg = Number(linGradientDegreeInput.value);
            linearGradientDegree = Math.max(Math.min(rawDeg, 360), 0);
            linGradientDegreeInput.value = linearGradientDegree;
            setGradient(); //reset the gradient with new value
        } else if (raw === "Conic") {
            gradientType = "conic-gradient";
            setGradient(); 
            
        } else {
            gradientType = "radial-gradient";
            setGradient();
        }
    }
    */
});

// listener for radial options
let radType = "Ellipse";
radTypePicker.addEventListener("change", () => {
    radType = radTypePicker.value;
    if (gradientCheckbox.checked) setGradient();
})


// listener for the degree input for lienar
linGradientDegreeInput.addEventListener('change', () => {
    const rawVal = Number(linGradientDegreeInput.value);
    linconGradientDegree = Math.max(Math.min(rawVal, 360), 0);
    linGradientDegreeInput.value = linconGradientDegree;
    if (gradientCheckbox.checked) setGradient();
});

gradientCheckbox.addEventListener('click', () => {
    if (gradientCheckbox.checked) {
        setGradient();
    } else {
        setGradient(0);
    }

});

gradientColorPicker1.addEventListener('input', () => {
    gradientColorHex1 = gradientColorPicker1.value;
    // change
    if (gradientCheckbox.checked) {
        setGradient();
    }
    // update label
    gradientColorLabel1.textContent = gradientColorHex1;
});

gradientColorPicker2.addEventListener('input', () => {
    gradientColorHex2 = gradientColorPicker2.value;
    // change
    if (gradientCheckbox.checked) {
        setGradient();
    }
    gradientColorLabel2.textContent = gradientColorHex2;
});


// function that sets the gradient
function setGradient (num) {
    // blank switch
    if (num === 0) {
        button.style.backgroundImage = "";
        return;
    }
    if (gradientType === "linear-gradient") {
        button.style.backgroundImage = `${gradientType}(${linconGradientDegree}deg, ${gradientColorHex1}, ${gradientColorHex2})`;
    } else if (gradientType === "radial-gradient") {
        button.style.backgroundImage = `${gradientType}(${radType}, ${gradientColorHex1}, ${gradientColorHex2})`;
    } else {
        button.style.backgroundImage = `${gradientType}(from ${linconGradientDegree}deg, ${gradientColorHex1}, ${gradientColorHex2})`;
    }
}

// function to make variables and visible controls match inputs
function syncGradient() {
    const raw = gradientTypePicker.value;
    gradientType = `${raw.toLowerCase()}-gradient`;
    linconGradientDegree = Number(linGradientDegreeInput.value);
    radType = radTypePicker.value;
    gradientColorHex1 = gradientColorPicker1.value;
    gradientColorHex2 = gradientColorPicker2.value;

    linGradientDegreeInput.hidden = raw === "Radial";
    linGradientDegreeLabel.hidden = raw === "Radial";
    radTypePicker.hidden = raw !== "Radial";
}

// end gradient stuff


borderColorPicker.addEventListener("input", () => {
    const val = borderColorPicker.value;
    button.style.borderColor = val;
    borderColorPickerLabel.textContent = val;
});

// border width
borderWidthSlider.addEventListener("input", () => {
    const val = Number(borderWidthSlider.value);
    // update
    borderWidthDisplay.value = val;
    button.style.borderWidth = `${val}px`;
    resizeText();
});
borderWidthDisplay.addEventListener("change", () => {
    const rawVal = Number(borderWidthDisplay.value);
    if (rawVal > Number(borderWidthSlider.max)) borderWidthDisplay.value = Number(borderWidthSlider.max);
    if (rawVal < Number(borderWidthSlider.min)) borderWidthDisplay.value = Number(borderWidthSlider.min);
    // update
    const val = Number(borderWidthDisplay.value);
    borderWidthSlider.value = val;
    button.style.borderWidth = `${val}px`;
    resizeText();
});

// border roundness (border radius)
borderRadiusSlider.addEventListener('input', () => {
    const val = Number(borderRadiusSlider.value);
    // update
    borderRadiusDisplay.value = val;
    button.style.borderRadius = `${val}px`;
    resizeText();
});
borderRadiusDisplay.addEventListener('change', () => {
    const rawVal = Number(borderRadiusDisplay.value);
    if (rawVal > Number(borderRadiusSlider.max)) borderRadiusDisplay.value = Number(borderRadiusSlider.max);
    if (rawVal < Number(borderRadiusSlider.min)) borderRadiusDisplay.value = Number(borderRadiusSlider.min);
    // update
    const val = Number(borderRadiusDisplay.value);
    borderRadiusSlider.value = val;
    button.style.borderRadius = `${val}px`;
    resizeText();
});

// change color when the mouse hovers over
hoverColorPicker.addEventListener('input', () => {
    const val = hoverColorPicker.value;
    // update the property and label
    button.style.setProperty("--hover-color", val);
    hoverColorPickerLabel.textContent = val;
});



/* COLUMN 3 */
let textColorPicker = document.getElementById("text-color");
let textColorPickerLabel = document.getElementById("text-color-label");
let fontPicker = document.getElementById("font-picker");
let fontWeightSlider = document.getElementById("font-weight-slider");
let fontWeightDisplay = document.getElementById("font-weight-display");
let fontItalicCheckbox = document.getElementById("italic-checkbox");
let fontTransformPicker = document.getElementById("font-transform-picker");
let textDecorPicker = document.getElementById("text-decor-picker");

textColorPicker.addEventListener('input', () => {
    const val = textColorPicker.value;
    // update everything
    button.style.setProperty("--text-color", val);
    textColorPickerLabel.textContent = val;
});

// fonts setup: using all default fonts according to https://www.w3schools.com/cssref/css_websafe_fonts.php
const fonts = ["Arial", "Verdana", "Tahoma", "Trebuchet MS", "Times New Roman", "Georgia", "Garamond", "Courier New", "Brush Script MT"];

// loop through everything to add options to the dropdown
fonts.forEach(font => {
    addFont(font);
});

// our listener
fontPicker.addEventListener('change', () => {
    button.style.fontFamily = `${fontPicker.value}, sans-serif`;

    // update box as fonts are different
    resizeText();
});

// font weight slider
fontWeightSlider.addEventListener('input', () => {
    const val = Number(fontWeightSlider.value);
    // update display and button font
    fontWeightDisplay.value = val;
    // calc real val
    const realVal = (val + 1)*100;
    button.style.fontWeight = realVal;
});

fontWeightDisplay.addEventListener('change', () => {
    const rawVal = Number(fontWeightDisplay.value);
    if (rawVal > Number(fontWeightSlider.max))  fontWeightDisplay.value = Number(fontWeightSlider.max);
    if (rawVal < Number(fontWeightSlider.min)) fontWeightDisplay.value = Number(fontWeightSlider.min);
    const val = Number(fontWeightDisplay.value);

    // update slider
    fontWeightSlider.value = val;
    // calc real val
    const realVal = (val + 1)*100;
    button.style.fontWeight = realVal;
});

// font italic checkbox time
// start by making it unchecked
fontItalicCheckbox.checked = false;
// event listener
fontItalicCheckbox.addEventListener('change', () => {
    const checked = fontItalicCheckbox.checked;
    if (checked) button.style.fontStyle = "italic";
    if (!checked) button.style.fontStyle = ""; // clear the style
});

// font transform options & style
// setup all the options we have
const fontTransformOptions = ["No Change", "Capitalize", "Uppercase", "Lowercase"];
fontTransformOptions.forEach(transform => {
    // we could make an addoption function but honestly it doesn't matter enough
    // just bring in those lines here lol
    const option = new Option(transform, transform);
    // don't do the preview thing cuz "No Change" wont' work
    fontTransformPicker.add(option);
});

// actual listener
fontTransformPicker.addEventListener('change', () => {
    // remember "No Change" isn't an actual css thing, it's just my default...
    if (fontTransformPicker.value !== "No Change") {
        // do the other three
        button.style.textTransform = fontTransformPicker.value;
    } else {
        button.style.textTransform = "";
    }
});

// font decoration options & style
// set up the lists 
const textDecorOptions = ["None", "Line-Through", "Underline", "Overline", "Underline & Overline" ];
textDecorOptions.forEach(decor => {
    // similar as above, make each option element
    const option = new Option(decor); // second elemnt isn't needed, it's the same
    // don't do preview thing, as underline & overline doesn't work
    textDecorPicker.add(option);
});

textDecorPicker.addEventListener('change', () => {
    // the underline overline thing
    const val = textDecorPicker.value;
    if (val !== "Underline & Overline") {
        button.style.textDecoration = val;
    } else {
        button.style.textDecoration = "underline overline"; // proper syntax version
    }
});

// text align picker
// options - center, left, right, justify
const textAlignOptions = ["Center", "Left", "Right", "Justify"];
let textAlignPicker = document.getElementById("text-align-picker");
textAlignOptions.forEach(align => {
    const option = new Option(align);
    textAlignPicker.add(option);
});

// set initial
textAlignPicker.value = "Center";
button.style.textAlign = "Center";

textAlignPicker.addEventListener('change', () => {
    // straightforward, assign the value
    button.style.textAlign = textAlignPicker.value;
    resizeText();
});

// letter spacing
let letterSpacingSlider = document.getElementById("letter-spacing-slider");
let letterSpacingDisplay = document.getElementById("letter-spacing-display");

letterSpacingSlider.addEventListener('input', () => {
    const val = Number(letterSpacingSlider.value);
    button.style.letterSpacing = `${val}em`;
    letterSpacingDisplay.value = val;
    resizeText();
});
letterSpacingDisplay.addEventListener('change', () => {
    const rawVal = Number(letterSpacingDisplay.value);
    // clamp
    const val = Math.max(Math.min(rawVal, Number(letterSpacingSlider.max)), Number(letterSpacingSlider.min));
    letterSpacingSlider.value = val;
    letterSpacingDisplay.value = val;
    button.style.letterSpacing = `${val}em`;
    resizeText();
})








// font import stuff from column 3...
let fontImportDialog = document.getElementById("font-import-dialog");
fontImportDialog.addEventListener("click", (event) => {
    // close it if clicks are outside
    if (event.target === fontImportDialog) fontImportDialog.close();
});

let fontSubmitButton = document.getElementById("font-import-submit");
let fontInput = document.getElementById("font-import-input");
fontSubmitButton.addEventListener("click", () => {
    const rawString = fontInput.value;
    fontSubmitButton.textContent = "Importing..."
    // the text we need to identify
    /* example of how it looks:
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
    We need to take out everything in that third link. 
    */
    // backslashes escape the forward slashes and dots. wildcard: match characters until you reach a double quote (or single), + is to keep grabbing till then.
    const match = rawString.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^"']+/);

    // grab the matched string
    if (match !== null) {
        // url works, let's go go go
        const fontURL = match[0];
        const URLobject = new URL(fontURL);
        const families = URLobject.searchParams.getAll("family");
        const fontNames = families.map(family => family.split(":")[0])
        //fontSubmitButton.textContent = fontNames;

        // make the link element
        const link = document.createElement('link');
        link.rel = 'stylesheet'
        link.href = fontURL;

        // link onload and onerror to check if it loaded successfully or not
        link.onload = async () => {
            // success, we close
            for (const name of fontNames) {
                // await font
                await document.fonts.load(`16px "${name}"`);
                // if not already in list, then add it
                if (!fonts.includes(name)) {
                    fonts.push(name);
                    addFont(name);
                }
            }
            // apply first new font
            fontPicker.value = fontNames[0];
            button.style.fontFamily = `"${fontNames[0]}", sans-serif`;
            resizeText();

            // clean up
            fontSubmitButton.textContent = "Import"; // return original label
            fontInput.value = "";
            fontImportDialog.close();
        }
        link.onerror = () => {
            fontImportFailed();
        }

        document.head.appendChild(link);
        
    } else {
        fontImportFailed();
    }
});

// function to add fonts
function addFont(font) {
    // Option(text,value) makes a new <option> element
    const option = new Option(font, font);

    // preview the font in the dropdown
    option.style.fontFamily = font;

    fontPicker.add(option);
}

function fontImportFailed() {
    fontSubmitButton.textContent = "An Error Occured";
    // delay a second before bringing back the add.
    setTimeout(() => {
        fontSubmitButton.textContent = "Import";
    }, 1000);

    fontInput.value = "";
}


/* RESET BUTTON FUNCTIONALITY */
let resetButton = document.getElementById("reset-button");

resetButton.addEventListener('click', () => {
    // reset the controls to waht's written in html
    document.querySelectorAll(".options input").forEach(input => {
        if (input.type === "checkbox") {
            input.checked = input.defaultChecked;
        } else {
            input.value = input.defaultValue;
        }
    });

    // clear up the three color labels
    const colorLabels = [shadowColorPickerLabel, colorPickerLabel, borderColorPickerLabel, hoverColorPickerLabel, textColorPickerLabel, gradientColorLabel1, gradientColorLabel2];
    for (const label of colorLabels) {
        label.textContent = '';
    }

    // hard reset font to Arial
    fontPicker.value = "Arial";

    // hard reset transform to No Change
    fontTransformPicker.value = "No Change";

    // hard reset align text to Center
    textAlignPicker.value = "Center";

    // hard reset text decor to none
    textDecorPicker.value = "None";
    { //hiding all the gradient related stuff together
        // hard reset the gradient dropdown and the variable
        gradientType = "linear-gradient";
        gradientTypePicker.value = "Linear";
        // show the linear stuff
        linGradientDegreeInput.hidden = false;
        linGradientDegreeLabel.hidden = false;
        // clear linear/conic gradient degree var
        linconGradientDegree = 0;
        // hard reset gradient colors
        gradientColorHex1 = "#ffffff";
        gradientColorHex2 = "#ffffff";
        // clear radial stuff
        radType = "Ellipse";
        radTypePicker.value = "Ellipse";
        radTypePicker.hidden = true;
    }

    // reset the actual button
    button.removeAttribute("style"); // removes everything that we set in js. css base is untouched.
    button.textContent = "Click Me!"; // not set in css, so we have to bring it back
    button.classList.toggle("shadow-off", !shadowCheckbox.checked);

    resizeText();
    saveControls();
});







// needed for everything, our base canvas
const canvas = document.querySelector(".canvas");


/* DUPLICATION FUNCTIONALITY */
// get the settings of the current selected button
let dupeButton = document.getElementById("dupe-button");
dupeButton.addEventListener('click', () => {
    // nothing if everything is gone
    if (!button.isConnected) return;

    const source = button; // original button
    const newBut = document.createElement('button');
    initFeatures(newBut);

    // copy looks that aren't in initFeatures
    newBut.style.cssText = source.style.cssText;
    newBut.textContent = source.textContent;
    newBut.classList.toggle("shadow-off", source.classList.contains("shadow-off"));
    // copy the control values
    newBut.settings = {...source.settings};

    // add to canvas
    canvas.appendChild(newBut);

    // it would sit on the same place as the old one so we gotta move it
    moveButton(newBut, source.offsetLeft + 20, source.offsetTop + 20);
    selectedButton(newBut);
});

/* MULTI BUTTON FEATURES */
// function to give a button everything it needs
function initFeatures(btn) {
    // gets all the css stuff, mostly, if it's in the class
    // add to the class
    btn.classList.add('board-button');
    btn.classList.add('shadow-off');

    btn.textContent = "Click Me!";

    btn.addEventListener("pointerdown", () => selectedButton(btn));
    makeDraggable(btn);

    
    btn.settings = {...initSettings}; // fresh object w/ same values
}

// add a new button with the listener
let addButton = document.getElementById("add-button");
addButton.addEventListener('click', () => {
    const newBut = document.createElement('button');
    initFeatures(newBut);
    canvas.appendChild(newBut);
    selectedButton(newBut); // make it the selected one
    resizeText();

    placeButton(newBut, document.querySelectorAll(".board-button").length - 1);
    
});

// delete button listener
let deleteButton = document.getElementById("remove-button");
deleteButton.addEventListener('click', () => {

    // nothing to delete if current button is gone
    if (!button.isConnected) return;

    button.remove();

    // find what's left
    const next = document.querySelector(".board-button");
    if (next) selectedButton(next);

    // removed less optimized and not working code
    /*
    // get the currently selected button
    let delBut = null;
    const fullCanvas = document.querySelectorAll(".board-button");
    for (const item of fullCanvas) {
        if (item.classList.contains("selected")) {
            delBut = item;
        }
    }

    // select a different button, the first one in the list
    const newCanvas = document.querySelectorAll(".board-button");
    if (newCanvas.length !== 0) {
        delBut.remove(); // delete
        selectedButton(newCanvas[0]);
    } else {
        delBut.remove();
    }
    */
});

/* DRAGGABILITY FUNCTIONALITY */
function makeDraggable(b){
    let startX, startY;


    b.addEventListener("pointerdown", (e) => {
        // remember where we grabbed. relative to button's current offset
        startX = e.clientX - b.offsetLeft;
        startY = e.clientY - b.offsetTop;
        b.setPointerCapture(e.pointerId); // keep getting events if the mouse slips off
    });

    b.addEventListener("pointermove", (e) => {
        // if not dragging...
        if (!b.hasPointerCapture(e.pointerId)) return;
        b.classList.add("dragging"); // adding dragging to the css classlist
        // using the moveButton function written below
        moveButton(b, e.clientX - startX, e.clientY - startY);
    });

    b.addEventListener("lostpointercapture", (e) => {
        b.classList.remove("dragging");
    });

    observer.observe(b, {box: "border-box"});

}

// the move button function has to be able to keep everything inside too.
// and we need to build functionality in the case that it's against the border and is changed
const EDGE = 3; // kepe square corners clear of the canvas' rounded ones

// change: adding b, now it takes in which button to move
function moveButton(b, x,y) {
    const maxX = canvas.clientWidth - b.offsetWidth - EDGE;
    const maxY = canvas.clientHeight - b.offsetHeight - EDGE;

    b.style.left = `${Math.max(EDGE, Math.min(maxX, x))}px`; // clamping them both
    b.style.top = `${Math.max(EDGE, Math.min(maxY, y))}px`;
}

// what's mentioend above. functionality for when its against the border and changed
// https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver
const observer = new ResizeObserver(() => {
    document.querySelectorAll(".board-button").forEach((b) => {
        moveButton(b, b.offsetLeft, b.offsetTop);
    });
});
observer.observe(canvas);

// button selecter function
function selectedButton(clicked) {
    // remove selected from current button
    button.classList.remove("selected");

    // make button refer to the one clicked
    button = clicked;

    // add selected to the new button
    button.classList.add("selected");

    // load all the values from the button into the options
    loadControls(button.settings);
}

// in theory we would have to do like 20 different of these settings individually
// there must be a way to store everything
// al the controls
const controls = document.querySelectorAll(".options input, .options select");

function readControls() {
    // automate filling up settings
    const settings = {};
    controls.forEach((c) => {
        settings[c.id] = c.type === "checkbox" ? c.checked : c.value;
    });
    return settings;
}

function loadControls(settings) {
    controls.forEach((c) => {
        if (c.type === "checkbox") {
            c.checked = settings[c.id];
        } else {
            c.value = settings[c.id];
        }

        // hex label right after each color picker so...
        if (c.type === "color") c.nextElementSibling.textContent = c.value;
    });
    syncGradient(); // sync the gradients
}

function saveControls() {
    button.settings = readControls();
}

// events from every control go to .options
const options = document.querySelector(".options");
options.addEventListener("input", saveControls);
options.addEventListener("change", saveControls);

// intiial settings
const initSettings = readControls();

document.querySelectorAll(".board-button").forEach((b) => {
    initFeatures(b);
});
selectedButton(button);

// center button, down and right by n spots
function placeButton(b, n) {
    const x = (canvas.clientWidth - b.offsetWidth) /2;
    const y = (canvas.clientHeight - b.offsetHeight) / 2;
    const nudge = (n % 8) * 10; // start over after 8, to avoid it going flying everywhere
    moveButton(b, x + nudge, y - nudge); // make it go up instead
}


// make both buttons centered, one just above the other
document.querySelectorAll(".board-button").forEach(placeButton);