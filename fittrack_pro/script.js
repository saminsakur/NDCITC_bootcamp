const btn = document.querySelector(".btn");
const streak = document.querySelector("#strk-num");
let workoutNumber = document.querySelector(".workout-num");
let calories_count = document.querySelector(".calories-num");
let minutes_count = document.querySelector(".minutes-num");
let repsNum = document.querySelector(".reps-num");
const button = document.querySelectorAll(".button");
const activity = document.getElementsByClassName("activity");

let strkNum = 0;
let c = 0, m = 0, w = 0, rps = 0;

const minutes = [15, 20, 12, 30, 25, 10];
const cals = [85, 220, 65, 120, 180, 140];
const trues = Array(minutes.length).fill(false);

// Streak button
btn.onclick = () => {
    streak.innerText = `🔥 ${strkNum} day streak`;
    strkNum++;
    alert("Streak increased! Keep it up");
};

// Function to handle workout button clicks
function handleWorkout(index) {
    c += cals[index];
    m += minutes[index];
    calories_count.innerText = c;
    minutes_count.innerText = m;

    if (!trues[index]) {
        workoutNumber.innerText = ++w;
        trues[index] = true;
    }

    repsNum.innerText = ++rps;
}

// Attach event listeners dynamically
button.forEach((button, index) => {
    button.addEventListener("click", () => handleWorkout(index));
});