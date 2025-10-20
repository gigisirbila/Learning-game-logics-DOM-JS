"use strict";

let cube = document.querySelector(".cube");
let area = document.querySelector(".bg");
let startButton = document.querySelector(".start-btn");
let loseTitle = document.querySelector(".lose-alert");

const timerDisplay = document.querySelector(".timer");
let x = 0;
let y = 0;
const speed = 10;
let isRunning = false;
let tryAgain = false;
let borderTouch = 0;

cube.tabIndex = 0;
// focusing on cube -start - stop button
startButton.addEventListener("click", () => {
  cube.focus();
  if (!isRunning) {
    isRunning = true;
    startButton.textContent = "Stop";
    startButton.style.backgroundColor = "red";
  } else {
    isRunning = false;
    startButton.textContent = "Start";
    startButton.style.backgroundColor = "";
    cube.blur();
    let food = null;
  }
});

cube.addEventListener("keydown", (e) => {
  // fix window scrolling on key down
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault(); // stop page from scrolling
  }
  // translates Cubes parameters as object values
  const areaRect = area.getBoundingClientRect();
  const cubeRect = cube.getBoundingClientRect();

  // manual cube move

  if (e.key === "ArrowUp") y -= speed;
  if (e.key === "ArrowDown") y += speed;
  if (e.key === "ArrowLeft") x -= speed;
  if (e.key === "ArrowRight") x += speed;

  // bounce against border

  if (cubeRect.bottom >= areaRect.bottom && e.key === "ArrowDown") {
    borderTouch++;
    y -= speed * 2;
  }
  if (cubeRect.top <= areaRect.top && e.key === "ArrowUp") {
    borderTouch++;
    y += speed * 2;
  }
  if (cubeRect.left <= areaRect.left && e.key === "ArrowLeft") {
    borderTouch++;
    x += speed * 2;
  }
  if (cubeRect.right >= areaRect.right && e.key === "ArrowRight") {
    borderTouch++;
    x -= speed * 2;
  }

  // If border touch is more than 3 = l O S E

  if (borderTouch > 3) {
    loseTitle.style.display = "flex";
    cube.blur();
    if (!tryAgain) {
      tryAgain = true;
      startButton.textContent = "Try again";
      startButton.style.backgroundColor = "";
      startButton.addEventListener("click", () => {
        window.location.reload();
      });
    }
  }

  cube.style.transform = `translate(${x}px, ${y}px)`;
  console.log(borderTouch);
});
