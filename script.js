// ===== PERSONAL SETTINGS: edit these before publishing =====
const SECRET_PASSWORD = "311226"; // Change this to your own secret 4-digit code.
const BESTIE_NAME = "Anoosha Malik";
// ==========================================================

const lockScreen = document.getElementById("lockScreen");
const welcomeScreen = document.getElementById("welcomeScreen");
const letterScreen = document.getElementById("letterScreen");
const finalScreen = document.getElementById("finalScreen");
const dots = document.getElementById("dots");
const lockMessage = document.getElementById("lockMessage");
let entered = "";

function updateDots() {
  dots.textContent = Array.from({length: SECRET_PASSWORD.length}, (_, i) => i < entered.length ? "♥" : "♡").join(" ");
}
function pressKey(key) {
  if (entered.length >= SECRET_PASSWORD.length) return;
  entered += key;
  updateDots();
  if (entered.length === SECRET_PASSWORD.length) {
    if (entered === SECRET_PASSWORD) {
      lockScreen.classList.add("hidden");
      welcomeScreen.classList.remove("hidden");
    } else {
      lockMessage.textContent = "Oops! That code isn't correct. Try again 💗";
      setTimeout(() => { entered = ""; updateDots(); lockMessage.textContent = ""; }, 850);
    }
  }
}
document.querySelectorAll("[data-key]").forEach(button => {
  button.addEventListener("click", () => pressKey(button.dataset.key));
});
document.getElementById("backspace").addEventListener("click", () => {
  entered = entered.slice(0, -1);
  updateDots();
  lockMessage.textContent = "";
});
document.getElementById("openLetter").addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  letterScreen.classList.remove("hidden");
});
document.getElementById("finalButton").addEventListener("click", () => {
  letterScreen.classList.add("hidden");
  finalScreen.classList.remove("hidden");
});
document.addEventListener("keydown", event => {
  if (/^[0-9]$/.test(event.key) && !lockScreen.classList.contains("hidden")) pressKey(event.key);
  if (event.key === "Backspace" && !lockScreen.classList.contains("hidden")) {
    entered = entered.slice(0, -1); updateDots();
  }
});
updateDots();
