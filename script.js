/* ===== GIF ARRAYS ===== */
const askGifs = [
    "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
    "https://media.giphy.com/media/3oriO6qJiXajN0TyDu/giphy.gif",
    "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
  ];
  
  const successGifs = [
    "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif",
    "https://media.giphy.com/media/l4FGpP4lxGGgK5CBW/giphy.gif"
  ];
  
  let gifs = [];
  let currentGif = 0;
  
  const gifDisplay = document.getElementById("gifDisplay");
  
  /* ===== Page Detection ===== */
  const page = document.body.dataset.page;
  
  if (page === "ask") gifs = askGifs;
  if (page === "success") gifs = successGifs;
  
  function updateGif() {
    gifDisplay.src = gifs[currentGif];
  }
  
  /* ===== GIF Switching ===== */
  document.getElementById("nextGif")?.addEventListener("click", () => {
    currentGif = (currentGif + 1) % gifs.length;
    updateGif();
  });
  
  document.getElementById("prevGif")?.addEventListener("click", () => {
    currentGif = (currentGif - 1 + gifs.length) % gifs.length;
    updateGif();
  });
  
  /* ===== Ask Page Logic ===== */
  if (page === "ask") {
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
  
    const noSound = document.getElementById("noSound");
    const yesSound = document.getElementById("yesSound");
  
    let noClicks = 0;
  
    const noTexts = [
      "Are you sure?",
      "Think again 😢",
      "Wacuka?!👀👀 ",
      "Please don’t do this to me 🙏🏾",
      "My heart is breaking 💔",
      "Last chance…",
      "Ata na smocha??!😩"
    ];
  
    noBtn.addEventListener("click", () => {
      noSound.currentTime = 0;
      noSound.play();
  
      noClicks++;
      noBtn.textContent = noTexts[noClicks % noTexts.length];
  
      const scale = 1 + noClicks * 0.3;
      yesBtn.style.transform = `scale(${scale})`;
    });
  
    yesBtn.addEventListener("click", () => {
      yesSound.play();
      setTimeout(() => {
        window.location.href = "yes.html";
      }, 300);
    });
  }
  
  /* ===== Init ===== */
  updateGif();
  