const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");
const finalText = document.querySelector(".final-text");

// bouton NO qui fuit
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * questionContainer.offsetWidth);
  const newY = Math.floor(Math.random() * questionContainer.offsetHeight);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

// bouton YES
yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  // après le cœur
  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";

    gifResult.play();

    // afficher "I KNEW IT" après la vidéo
    setTimeout(() => {
      finalText.style.display = "block";
    }, 2000); // ajuste selon la durée de ton mème

  }, 3000);
});
