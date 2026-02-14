const slides = [
  {
    title: "Will you be my valetnines MERI?",
    text: "",
    type: "continue",
  },
  {
    title: "",
    text: `I don’t know when it happened… maybe in the middle of a random laugh, or the way your name started feeling like home in my mouth. But somewhere between the first hello and now, you became my favorite thought. Not the loud kind, not the dramatic kind… the quiet one that stays. The one that feels right. And I don’t want to pretend anymore that this is just a feeling I’ll let pass. I want you. Not for a moment. Not for a season. I want you in my ordinary days, in my random stories, in the soft parts of my life.`,
    type: "continue",
  },
  {
    title: "",
    text: `Every time I try to act normal around you, my heart betrays me. It races like it knows something bigger is happening. Like it already decided before I did. And the truth is… I don’t want to hold back anymore. I don’t want to be the almost, the maybe, the what if. I want to be the one who chooses you openly. The one who stands beside you without hesitation. The one who gets to say you’re mine and means it with everything in him.`,
    type: "continue",
  },
  {
    title: "",
    text: `I don’t promise perfection. I don’t promise a life without misunderstandings or hard days. But I promise effort. I promise loyalty. I promise that if you give me your hand, I will hold it like it’s something rare, something sacred. I will choose you on the days you’re easy to love and especially on the days you’re not. Because this isn’t a crush. This isn’t temporary. This is me looking at you and knowing I don’t want to search anymore.`,
    type: "continue",
  },
  {
    title: "",
    text: `You have this way of making the world feel softer. Like chaos lowers its voice when you’re around. And I keep thinking… what if we stopped pretending this is just coincidence? What if we admitted that maybe, just maybe, we were meant to collide like this? I don’t want to watch you from a distance and wonder what could have been. I want to build something real with you. Something steady. Something ours.`,
    type: "continue",
  },
  {
    title: "",
    text: `So here I am, not hiding behind jokes or late-night hints. Just me. Vulnerable. Honest. A little scared, but more sure than I’ve ever been about anything. I don’t want half of your heart. I don’t want temporary attention. I want the real thing. I want to wake up knowing we chose each other. I want to be the one you run to, the one you trust, the one you call yours without doubt.`,
    type: "continue",
  },
  {
    title: "",
    text: `If you let me, I will be yours in the simplest and strongest way. Not to control you, not to cage you… but to stand beside you. To grow with you. To protect what we build. So this is me asking, not casually, not playfully, but sincerely… Will you be mine? Not just today. Not just in secret. But fully, proudly, beautifully mine — and let me be completely yours?`,
    type: "continue",
  },
  {
    title: "So Wil you?",
    text: "",
    type: "proposal",
  },
];

const titleEl = document.getElementById("title");
const textEl = document.getElementById("text");
const heroEl = document.getElementById("hero");
const continueBtn = document.getElementById("continueBtn");
const proposalWrap = document.getElementById("proposal");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonArea = document.getElementById("buttonArea");
const progressBar = document.getElementById("progressBar");

const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModalBtn");

let idx = 0;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function setFade(el) {
  el.classList.remove("fade");
  // force reflow to restart animation
  void el.offsetWidth;
  el.classList.add("fade");
}

function setProgress() {
  const pct = (idx / (slides.length - 1)) * 100;
  progressBar.style.width = `${clamp(pct, 0, 100)}%`;
}

function setMode(type) {
  if (type === "proposal") {
    continueBtn.style.display = "none";
    proposalWrap.style.display = "block";
    placeNoButtonRandom();
  } else {
    proposalWrap.style.display = "none";
    continueBtn.style.display = "inline-block";
  }
}

function render() {
  const slide = slides[idx];
  titleEl.textContent = slide.title || "";
  textEl.textContent = slide.text || "";
  // First page: question + continue only
  heroEl.style.display = idx === 0 ? "none" : "grid";
  setFade(titleEl);
  setFade(textEl);
  setMode(slide.type);
  setProgress();
}

function next() {
  idx = clamp(idx + 1, 0, slides.length - 1);
  render();
}

function placeNoButtonRandom() {
  const areaRect = buttonArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 8;
  const maxX = Math.max(padding, areaRect.width - btnRect.width - padding);
  const maxY = Math.max(padding, areaRect.height - btnRect.height - padding);

  const x = padding + Math.random() * (maxX - padding);
  const y = padding + Math.random() * (maxY - padding);

  noBtn.style.left = `${Math.round(x)}px`;
  noBtn.style.top = `${Math.round(y)}px`;
}

function openModal() {
  modal.classList.add("is-open");
  closeModalBtn.focus({ preventScroll: true });
}

function closeModal() {
  modal.classList.remove("is-open");
}

continueBtn.addEventListener("click", next);

yesBtn.addEventListener("click", () => {
  openModal();
});

// "No" keeps moving around (hover + click + touch)
noBtn.addEventListener("mouseenter", placeNoButtonRandom);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  placeNoButtonRandom();
});
noBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    placeNoButtonRandom();
  },
  { passive: false },
);

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

window.addEventListener("resize", () => {
  if (slides[idx]?.type === "proposal") placeNoButtonRandom();
});

render();

