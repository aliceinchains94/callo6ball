const answers = [
  { image: "c1.jpg", text: "MAYBE! HOHO. JUST BE PATIENT!" },
  { image: "c2.jpg", text: "YES!!!!! YES ABSOLUTELY!!!!!!!!!!" },
  { image: "c3.jpg", text: "GREAT IDEA MY FRIEND!" },
  { image: "c4.jpg", text: "LET'S..TRY SOMETHING ELSE?" },
  { image: "c6.jpg", text: "HAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHA." },
  { image: "c7.jpg", text: "HE." }
];

const ball = document.getElementById("ball");
const six = document.getElementById("six");
const picture = document.getElementById("picture");
const answer = document.getElementById("answer");

answers.forEach(({ image }) => {
  new Image().src = image;
});

let shaking = false;
let last = -1;

function pickAnswer() {
  let index;
  do {
    index = Math.floor(Math.random() * answers.length);
  } while (index === last);
  last = index;
  return answers[index];
}

ball.addEventListener("click", () => {
  if (shaking) return;
  shaking = true;
  answer.textContent = "";
  picture.hidden = true;
  six.hidden = false;
  ball.classList.add("shake");

  setTimeout(() => {
    const result = pickAnswer();
    picture.src = result.image;
    picture.alt = "Drawing for the answer";
    picture.hidden = false;
    six.hidden = true;
    answer.textContent = result.text;
    ball.classList.remove("shake");
    shaking = false;
  }, 700);
});