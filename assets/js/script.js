const playButton = document.getElementById("playButton");
const myAudio = document.getElementById("myAudio");
playButton.style = "display:block; font-size:50px;padding:10px";
playButton.onclick = () => {
  let title = document.createElement("h1");
  document.body.appendChild(title);
  myAudio.play();
  playButton.style = "display:none;";
  title.textContent = "الي بيقرا الكلام ده بيتاخد جامد";
  title.style = "font-size: 85px;";
};
