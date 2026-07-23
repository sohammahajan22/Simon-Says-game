// Game ka sequence store karega (computer ke colors)
let gameSeq = [];

// User jis order me buttons click karega wo store hoga
let userSeq = [];

// Game ke saare button colors ka array
let btns = ["yellow", "red", "purple", "green"];

// Check karta hai ki game start hua hai ya nahi
// false = game start nahi hua
// true = game already start ho chuka hai
let started = false;

// Current game level store karta hai
// Har levelUp() par 1 se increase hota hai
let level = 0;

// HTML ke <h2> element ko select karta hai
// Isi me "Level 1", "Level 2", "Game Over" display hoga
let h2 = document.querySelector("h2");

// Keyboard par koi bhi key press hone par ye function chalega
document.addEventListener("keypress", function (){

    // Console me "game started" print karega (Debugging ke liye)
    console.log("game started");

    // Check karega ki game pehle se start hua hai ya nahi
    if(started == false) {

        // Console me message print karega
        console.log("game is started");

        // Game ko start mark kar dega
        // Ab dubara key press karne se game restart nahi hoga
        started = true;

        // Game ka pehla level start karega
        // Random color generate hoga aur flash hoga
        levelUp();
    }
});

// Button ko thodi der ke liye flash (highlight) karne wala function
function btnFlash(btn) {

    // Button me "flash" class add karega
    // Isse CSS ka flash effect apply hoga
    btn.classList.add("flash");

    // 250 milliseconds baad ye function chalega
    setTimeout(function () {

        // Button se "flash" class hata dega
        // Isse button normal color me aa jayega
        btn.classList.remove("flash");

    }, 250);

}
// User ke click kiye hue button ko thodi der ke liye highlight karega
function userFlash(btn) {

    // Button me "userflash" class add karega
    // Isse user click animation dikhega
    btn.classList.add("userflash");

    // 250 milliseconds baad ye function chalega
    setTimeout(function () {

        // "userflash" class remove karega
        // Button phir se normal ho jayega
        btn.classList.remove("userflash");

    }, 250);
}

// Har level par game ko update karega aur naya random button choose karega
function levelUp() {

    // User ka purana sequence clear kar do
    // Kyuki har level me user fir se sequence repeat karega
    userSeq = [];

    // Level ko 1 se increase karo
    level++;

    // h2 heading me current level show karo
    h2.innerText = `Level ${level}`;

    // 0 se 3 tak random index generate karo
    let randIdx = Math.floor(Math.random() * btns.length);

    // Random index se color nikalo
    let randColor = btns[randIdx];

    // Us color wale button ko HTML se select karo
    let randBtn = document.querySelector(`.${randColor}`);

    // Random color ko game sequence me store karo
    gameSeq.push(randColor);

    // Console me game sequence print karo (Debugging ke liye)
    console.log(gameSeq);

    // Random button ko flash karao
    btnFlash(randBtn);
}

// User ke answer ko game sequence se compare karega
function checkAns(idx) {

    // Agar current answer sahi hai
    if(userSeq[idx] === gameSeq[idx]) {

        // Agar user ne pura sequence complete kar diya
        if(userSeq.length == gameSeq.length) {

            // 1 second baad next level start hoga
            setTimeout(levelUp, 1000);
        }

    } else {

        // Game Over message aur score show karega
        h2.innerHTML = `Game Over ! Your Score was <b>${level}</b> <br> Press any key to start.`;

        // Body ka background red karega
        document.querySelector("body").style.backgroundColor = "red";

        // 150ms baad background normal karega
        setTimeout(function () {

            // Background ko white karega
            document.querySelector("body").style.backgroundColor = "white";

        }, 150);

        // Game ko reset karega
        reset();
    }
}

// User ke button click ko handle karega
function btnPress(){

    // Console me clicked button print karega
    console.log(this);

    // Clicked button ko variable me store karega
    let btn = this;

    // User click animation dikhayega
    userFlash(btn);

    // Button ka id (color) nikalega
    let userColor = btn.getAttribute("id");

    // User ka color sequence me add karega
    userSeq.push(userColor);

    // Last clicked answer ko check karega
    checkAns(userSeq.length-1);
}

// Saare buttons ko select karega
let allBtns = document.querySelectorAll(".btn");

// Har button par click event lagayega
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Game ko initial state me reset karega
function reset() {

   // Game ko stop karega
   started = false;

   // Computer ka sequence clear karega
   gameSeq = [];

   // User ka sequence clear karega
   userSeq = [];

   // Level ko 0 karega
   level = 0;
}