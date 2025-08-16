let mybg = document.querySelector(".landing");

let myimages = [
  'url("images/01.jpg")',
  'url("images/02.jpg")',
  'url("images/03.jpg")',
  'url("images/04.jpg")',
  'url("images/05.jpg")',
  'url("images/landing.jpg")',
];

let RandBackOpt = setInterval(function () {
  let rand = Math.floor(Math.random() * myimages.length);

  mybg.style.backgroundImage = myimages[rand];
}, 7000);

let myicon = document.querySelector(".symbol");
let mysidePan = document.querySelector(".side");

myicon.onclick = function () {
  mysidePan.style.display = "block";
  console.log("Ahmed");
  myicon.style.display = "none";
};

mysidepan.onblur = function () {
  mysidePan.style.display = "none";
};
