# LEGACY NOTES

## 1. Native JavaScript Equivalents of jQuery Calls

### 1. $(document).ready(function () {})

Native JavaScript:
document.addEventListener("DOMContentLoaded", function () {
// Code runs when HTML is loaded
});

Explanation: It runs code when the HTML document has been loaded and parsed.

### 2. $("#name").val()

Native JavaScript:
document.querySelector("#name").value

Explanation: It gets the value entered in the name input field.

### 3. .after(html)

Native JavaScript:
element.insertAdjacentHTML("afterend", html);

Explanation: It inserts HTML immediately after the selected element.

### 4. $(".error").remove()

Native JavaScript:
document.querySelectorAll(".error").forEach((element) => element.remove());

Explanation: It finds and removes all elements with the error class.

### 5. .text(...).hide().fadeIn(400)

Native JavaScript:
element.textContent = message;
element.style.opacity = "0";
element.style.display = "block";

requestAnimationFrame(() => {
element.style.transition = "opacity 400ms";
element.style.opacity = "1";
});

Explanation: It updates the text and displays the element with a fade-in effect. CSS transitions replace jQuery's animation.

### 6. $form[0].reset()

Native JavaScript:
form.reset();

Explanation: It resets the form fields to their initial values.

## 2. Three Legacy Smells

### 1. Using var

The old script uses var to declare variables. Modern JavaScript generally uses const or let because their scope is easier to understand.

### 2. Using $.trim()

The script uses $.trim() to remove extra spaces. Modern JavaScript can use the built-in string method trim(), such as nameInput.value.trim().

### 3. Using indexOf()

The script uses email.indexOf("@") to check whether the email contains @. Modern JavaScript can use email.includes("@"), which is easier to read.
