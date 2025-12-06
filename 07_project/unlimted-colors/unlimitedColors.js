const randomColors = () => {
  const hexCodeFormat = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    const randomNumber = Math.floor(Math.random() * 16);
    color += hexCodeFormat[randomNumber];
  }
  return color;
};

let interValSeqeunce;
console.log(Math.floor(Math.random() * 16));
document.querySelector("#start").addEventListener("click", () => {
  if (!interValSeqeunce) {
    // very imp
    interValSeqeunce = setInterval(() => {
      document.body.style.backgroundColor = randomColors();
    }, 1000);
  }
});

document.querySelector("#stop").addEventListener("click", () => {
  clearInterval(interValSeqeunce);
  interValSeqeunce = null;
});
