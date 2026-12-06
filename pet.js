//accessing elements

//pet screen
const petScreen = document.getElementById("pet-screen");

//dog naming
const nameInput = document.getElementById("dog-name");
const nameBanner = document.getElementById("name-banner");

//progress bars
const happinessBar = document.getElementById("happiness-bar");
const energyBar = document.getElementById("energy-bar");
const hungerBar = document.getElementById("hunger-bar");
const hygieneBar = document.getElementById("hygiene-bar");

//buttons
const playBtn = document.getElementById("play-btn");
const feedBtn = document.getElementById("feed-btn");
const sleepBtn = document.getElementById("sleep-btn");
const showerBtn = document.getElementById("shower-btn");

//poop timer
const poopTimerDisplay = document.getElementById("poop-timer");

//dog ascii art
const dogSprites = {
  neutral: `
    .
 ..^____/
\`-. ___ )
  ||  ||
  `,
  happy: `
        (wag)
    .      /
  ..^ ____/
 \`-. ___ )
   ||  ||
  `,
  tired: `
  .      zZ
 > < ^____/
\`-. ___ )
  ||  ||
  `,
  hungry: `
  .     (woof?)
 ..o____/
\`-. ___ )
  ||  ||
  `,
  pooping: `
  .
..>____/
\`-. ___ )  ~@
  ||  ||
  `,
  stinky: `
  .    ~  ~
 ..x____/(ew!)
\`-. ___ )  ~
  ||  ||
  `,
  sad: `
  .
 ; ;>____/(whimper)
\`-. ___ )
  ||  ||
  `
};

//when text is typed into the dog name box, it changes the text on the banner
nameInput.addEventListener("input", function() {
  nameBanner.textContent = nameInput.value || "Unnamed Dog";
});

//poop variables
let poopTimer = 120;
let isPooping = false;

//turning seconds to mins
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return minutes + ":" + seconds;
}

//initialize the stats at 100
let happiness = 100;
let energy = 100;
let hunger = 100;
let hygiene = 100;

//updating the dog's art depending on their stat values
function updatePetState() {
    if(isPooping){
        petScreen.textContent = dogSprites.pooping;
    } else if(hygiene < 30) {
        petScreen.textContent = dogSprites.stinky;
    } else if (hunger < 30) {
        petScreen.textContent = dogSprites.hungry;
    } else if (energy < 30) {
        petScreen.textContent = dogSprites.tired;
    } else if (happiness < 30) {
        petScreen.textContent = dogSprites.sad;
    } else if (happiness > 60 && hunger > 70 && energy > 70 && hygiene > 70) {
        petScreen.textContent = dogSprites.happy;
    } else {
        petScreen.textContent = dogSprites.neutral;
    }
}
//update the dog status asap
updatePetState();

setInterval(function(){
    //subtract stats over time (per 2 seconds)
    happiness = Math.max(0, happiness - 2);
    hunger = Math.max(0, hunger - 3);
    energy = Math.max(0, energy - 1);
    hygiene = Math.max(0, hygiene - 2);
    poopTimer = poopTimer - 1;

    if (poopTimer <= 0) {
        isPooping = true;

        //subtract 25 hygiene points from pooping
        hygiene = Math.max(0, hygiene - 25);
        hygieneBar.value = hygiene;

        poopTimer = 120; // Reset back to 2 minutes
        updatePetState();
    }

    //update the bar values
    happinessBar.value = happiness;
    hungerBar.value = hunger;
    energyBar.value = energy;
    hygieneBar.value = hygiene;

    //update poop timer
    poopTimerDisplay.textContent = formatTime(poopTimer);

    //updating the dog status
    updatePetState();
}, 1000);

//adding 5 each time you play with the dog
playBtn.addEventListener("click", function(){
    happiness = Math.min(100, happiness + 5);
    happinessBar.value = happiness;
    updatePetState();
});

//adding 5 each time you feed the dog
feedBtn.addEventListener("click", function(){
    hunger = Math.min(100, hunger + 5);
    hungerBar.value = hunger;
    updatePetState();
});

//adding 20 each time the dog sleeps
sleepBtn.addEventListener("click", function(){
    energy = Math.min(100, energy + 20);
    energyBar.value = energy;
    updatePetState();
});

//adding 15 each time the dog showers
showerBtn.addEventListener("click", function() {
  isPooping = false;
  hygiene = Math.min(100, hygiene + 15);
  hygieneBar.value = hygiene;
  updatePetState();
});