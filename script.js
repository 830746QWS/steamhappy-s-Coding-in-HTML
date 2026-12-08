let slide = 1

const button = document.querySelector(".startbutton");
const startScreen = document.getElementById("startScreen");
const slidepal = document.getElementById("slideyeah")
const header = document.querySelector(".slidepanel");
const sound = document.getElementById("steamhappy");

const title = document.getElementById("title")
const main = document.getElementById("mainpara")

const next = document.getElementById("nextslide")
const prev = document.getElementById("prevslide")

const oneext = document.getElementById("extraslideone")
const twoext = document.getElementById("extraslidetwo")
const twoextt = document.getElementById("extraslidetwopt")
const twoexttt = document.getElementById("extraslidetwoptpt")

const thrext = document.getElementById("extraslidethr")
const thrextt = document.getElementById("extraslidethrpt")
const forext = document.getElementById("extraslidefor")
const forextt = document.getElementById("extraslideforpt")
const fivext = document.getElementById("extraslidefiv")
const fivextt = document.getElementById("extraslidefivpt")
const fivexttt = document.getElementById("extraslidefivptpt")

const sixext = document.getElementById("extraslidesix")
const svnext = document.getElementById("extraslidesvn")
const eigext = document.getElementById("extraslideeig")
const ninext = document.getElementById("extraslidenin")
const ninextt = document.getElementById("extraslideninpt")
const ninexttt = document.getElementById("extraslideninptpt")
const ninextttt = document.getElementById("extraslidenintt")

const extend = document.getElementById("extrasend")
const extendt = document.getElementById("extrasendt")

const extras = document.querySelectorAll(".extra");

function hideExtras() {
    extras.forEach(element => {
        element.style.display = "none";
    });
}

function prevSlide() {
    slide -= 1
    hideExtras();
    if (slide == 1) {
        prev.style.display = "none"
        next.style.display = "block";
        title.textContent = "WELCOME TO HTML"
        main.textContent = `Have you ever inspect elemented something and wondered what on earth was happening on the right side of your screen? That is HTML (stands for Hyper Text Markup Language). HTML is what makes the format of the website! HTML essentially explains the structure of the website and even displays the name of the tab (right now, it says "steamhappy's Coding in HTML"). For example, this text you\'re reading here is "h2" or "header 2" and in font size 25px but the title is "h1" or "header 1" with the font size of 50px.`;
        oneext.style.display = "block";
    } if (slide == 2) {
        next.style.display = "block";
        title.textContent = "1. WHY OR WHY NOT?"
        main.textContent = "Like most things HTML comes with some benefits but also comes with some negatives:"
        twoext.style.display = "flex";
        twoextt.style.display = "flex";
        twoexttt.style.display = "flex";
    } if (slide === 3) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "2. GET STARTED!";
        main.textContent = "HTML will usually start with these first lines:";
        thrext.style.display = "flex";
        thrextt.style.display = "flex";
    } if (slide === 4) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "3. TEXTS: HEADERS AND PARAGRAPHS";
        main.textContent = "Text is probably the most important feature in a website.\nFirstly: headers (your titles and such)\n \nThey have the tag <h> but will contain a number 1 thru 6 (e.g. <h1>, <h3>). The number just changes the size of the text. 1 being the biggest size, 6 being the smallest. Below is a comparison and the code used for said comparison:";
        forext.style.display = "flex";
        forextt.style.display = "flex";
    } if (slide === 5) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "4. TEXTS: FORMATTING TEXT";
        main.textContent = "Text formatting is also very important. It can highlight the important stuff or emphasize text or it can remove unwanted spaces or line breaks.";
        fivext.style.display = "flex";
        fivextt.style.display = "flex";
        fivexttt.style.display = "block";
    } if (slide === 6) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "5. IMAGES";
        main.textContent = "Images are also pretty straight forward. They use the tag <img> but this time, it doesn't have an ending tag. They instead require a source. To add a source, use src= in the tag." ;
        sixext.style.display = "block";
    } if (slide === 7) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "6. BUTTONS";
        main.textContent = "Buttons are made to be interacted with so the user could navigate through a site like those neat little next and previous slide buttons you've been using.";
        svnext.style.display = "block";
    } if (slide === 8) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "7. DIVS AND CLASSES";
        main.textContent = "The <div> tag is used as a container. It allows you to easily manipulate elements inside the div. For example, if you want to hide an entire section, use divs to do that without having to manually hook everything up to the same function.";
        eigext.style.display = "block";
    } if (slide === 9) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "8. STYLE AND SCRIPT TAGS (JS AND CSS)";
        main.textContent = "And here's the final tutorial slide! These two tags are also really important in making the website work and look good (if you know what you're doing)";
        ninext.style.display = "flex";
        ninextt.style.display = "flex";
        ninexttt.style.display = "flex";
        ninextttt.style.display = "block";
    } if (slide === 10) {
        prev.style.display = "block";
        next.style.display = "none";
        title.textContent = "RESOURCES I USED";
        main.textContent = "Below are sources I used for my images:\n \n Any screenshots of code/the result of the code is all made by me.\n \n Images of steamhappy and steamsad:";
        extend.style.display = "flex"
        extendt.style.display = "block"
    }
    
}

function nextSlide() {
    slide += 1
    console.log(slide)
    hideExtras();
    if (slide === 2) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "WHY OR WHY NOT?";
        main.textContent = "Like most things HTML comes with some benefits but also comes with some negatives:"
        twoext.style.display = "flex";
        twoextt.style.display = "flex";
        twoexttt.style.display = "flex";
    } if (slide === 3) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "GET STARTED!";
        main.textContent = "HTML will usually start with these first lines (or something similar but these are the important ones):";
        thrext.style.display = "flex";
        thrextt.style.display = "block";
    } if (slide === 4) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "TEXT: HEADERS AND PARAGRAPHS";
        main.textContent = "Text is probably the most important feature in a website.\nFirstly: headers (your titles and such)\n \nThey have the tag <h> but will contain a number 1 thru 6 (e.g. <h1>, <h3>). The number just changes the size of the text. 1 being the biggest size, 6 being the smallest. Below is a comparison and the code used for said comparison:";
        forext.style.display = "flex";
        forextt.style.display = "flex";
    } if (slide === 5) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "TEXT: FORMATTING TEXT";
        main.textContent = "Text formatting is also very important. It can highlight the important stuff, emphasize text or it can remove unwanted spaces or line breaks.";
        fivext.style.display = "flex";
        fivextt.style.display = "flex";
        fivexttt.style.display = "block";
    } if (slide === 6) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "IMAGES";
        main.textContent = "Images are also pretty straight forward. They use the tag <img> but this time, it doesn't have an ending tag. They instead require a source. To add a source, use src= in the tag." ;
        sixext.style.display = "block";
    } if (slide === 7) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "BUTTONS";
        main.textContent = "Buttons are made to be interacted with so the user could navigate through a site like those neat little next and previous slide buttons you've been using.";
        svnext.style.display = "block";
    } if (slide === 8) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "DIVS AND CLASSES";
        main.textContent = "The <div> tag is just used as a container. It allows you to easily manipulate elements inside the div. For example, if you want to hide an entire section, use divs to do that without having to manually hook everything up to the same function.";
        eigext.style.display = "block";
    } if (slide === 9) {
        prev.style.display = "block";
        next.style.display = "block";
        title.textContent = "STYLE AND SCRIPT TAGS (JS AND CSS)";
        main.textContent = "And here's the final tutorial slide! These two tags are also really important in making the website work and look good (if you know what you're doing)";
        ninext.style.display = "flex";
        ninextt.style.display = "flex";
        ninexttt.style.display = "flex";
        ninextttt.style.display = "block";
    } if (slide === 10) {
        prev.style.display = "block";
        next.style.display = "none";
        title.textContent = "RESOURCES I USED";
        main.textContent = "Below are sources I used for my images:\n \n Any screenshots of code/the result of the code is all made by me.\n \n Images of steamhappy and steamsad:";
        extend.style.display = "flex"
        extendt.style.display = "block"
    }
    
}


document.addEventListener("DOMContentLoaded", function() {
    button.addEventListener("click", async function() {
        sound.currentTime = 0;
        await sound.play();

        startScreen.classList.add("fade-out");

        setTimeout(function() {
            startScreen.style.display = "none";
            header.style.display = "block";
            slidepal.style.display = "flex";
        }, 1500);
    });
});

function toggleSide() {
    const panel = document.getElementById("panel");

    if (panel.style.display === "none") {
        panel.style.display = "block";
    } else {
        panel.style.display = "none";
    }
}

function slideOne() {
    if (slide === 1) {

    } else {
        slide = 1
    hideExtras();
    prev.style.display = "none"
    next.style.display = "block";
    title.textContent = "WELCOME TO HTML"
    main.textContent = `Have you ever inspect elemented something and wondered what on earth was happening on the right side of your screen? That is HTML (stands for Hyper Text Markup Language). HTML is what makes the format of the website! HTML essentially explains the structure of the website and even displays the name of the tab (right now, it says "steamhappy's Coding in HTML"). For example, this text you\'re reading here is "h2" or "header 2" and in font size 25px but the title is "h1" or "header 1" with the font size of 50px.`;
    oneext.style.display = "block";
    }
}

function slideTwo() {
    slide = 2
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "WHY OR WHY NOT?";
    main.textContent = "Like most things HTML comes with some benefits but also comes with some negatives:"
    twoext.style.display = "flex";
    twoextt.style.display = "flex";
    twoexttt.style.display = "flex";
}

function slideThr() {
    slide = 3
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "GET STARTED!";
    main.textContent = "HTML will usually start with these first lines (or something similar but these are the important ones):";
    thrext.style.display = "flex";
    thrextt.style.display = "block";
}

function slideFor() {
    slide = 4
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "TEXT: HEADERS AND PARAGRAPHS";
    main.textContent = "Text is probably the most important feature in a website.\nFirstly: headers (your titles and such)\n \nThey have the tag <h> but will contain a number 1 thru 6 (e.g. <h1>, <h3>). The number just changes the size of the text. 1 being the biggest size, 6 being the smallest. Below is a comparison and the code used for said comparison:";
    forext.style.display = "flex";
    forextt.style.display = "flex";
}

function slideFiv() {
    slide = 5
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "TEXTS: FORMATTING TEXT";
    main.textContent = "Text formatting is also very important. It can highlight the important stuff or emphasize text or it can remove unwanted spaces or line breaks.";
    fivext.style.display = "flex";
    fivextt.style.display = "flex";
    fivexttt.style.display = "block";
}

function slideSix() {
    slide = 6
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "IMAGES";
    main.textContent = "Images are also pretty straight forward. They use the tag <img> but this time, it doesn't have an ending tag. They instead require a source. To add a source, use src= in the tag." ;
    sixext.style.display = "block";
}

function slideSev() {
    slide = 7
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "BUTTONS";
    main.textContent = "Buttons are made to be interacted with so the user could navigate through a site like those neat little next and previous slide buttons you've been using.";
    svnext.style.display = "block";
}

function slideEig() {
    slide = 8
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "DIVS AND CLASSES";
    main.textContent = "The <div> tag is just used as a container. It allows you to easily manipulate elements inside the div. For example, if you want to hide an entire section, use divs to do that without having to manually hook everything up to the same function.";
    eigext.style.display = "block";
}

function slideNin() {
    slide = 9
    hideExtras();
    prev.style.display = "block";
    next.style.display = "block";
    title.textContent = "STYLE AND SCRIPT TAGS (JS AND CSS)";
    main.textContent = "And here's the final tutorial slide! These two tags are also really important in making the website work and look good (if you know what you're doing)";
    ninext.style.display = "flex";
    ninextt.style.display = "flex";
    ninexttt.style.display = "flex";
    ninextttt.style.display = "block";
}