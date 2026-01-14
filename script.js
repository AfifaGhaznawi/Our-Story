const startDate = new Date("2025-01-14");

// Countdown
function updateCountdown() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("countdown").innerText =
    `⏳ ${days} days since 14 January 2025`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Play music on interaction
function toggleMessage() {
  document.getElementById("bg-music").play();
  document.getElementById("message").classList.toggle("hidden");
}

// Language content
const content = {
  en: {
    title: "💖 Our Story",
    subtitle: "One year since our hearts first spoke",
    message:
`Mustafa,

One year ago, on 14 January 2025,
a simple conversation began.
And somehow, it became my forever.

You became my calm,
my certainty,
my home.

I would choose that first conversation again.
I would choose you again.
Every day. Every lifetime.

Happy one year to the beginning of forever.

Yours, always,
Afifa 💕`
  },

  de: {
    title: "💖 Unsere Geschichte",
    subtitle: "Ein Jahr seit unsere Herzen miteinander sprachen",
    message:
`Mustafa,

Am 14. Januar 2025
begann alles mit einem einfachen Gespräch.
Und daraus wurde mein Zuhause.

Du wurdest meine Ruhe,
meine Sicherheit,
mein Herz.

Ich würde diesen ersten Moment immer wieder wählen.
Ich würde immer dich wählen.

Alles Liebe zum Beginn unseres Für-immer.

Für immer deine,
Afifa 💕`
  },

  fa: {
    title: "💖 داستان ما",
    subtitle: "یک سال از اولین گفت‌وگوی دل‌هایمان",
    message:
`مصطفای من،

در ۱۴ جنوری ۲۰۲۵
همه‌چیز با یک صحبت ساده شروع شد،
و همان شد تمام دنیای من.

تو آرامش من شدی،
خانه‌ام شدی،
عشق همیشگی‌ام.

اگر دوباره انتخاب کنم،
باز هم تو را انتخاب می‌کنم.

سالگرد آغاز ابدیت‌مان مبارک.

همیشه از آنِ تو،
عفیفه 💕`
  }
};

function setLang(lang) {
  document.getElementById("title").innerText = content[lang].title;
  document.getElementById("subtitle").innerText = content[lang].subtitle;
  document.getElementById("message").innerText = content[lang].message;
}

// Floating hearts
function createHeart() {
  const heart = document.createElement("span");
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 300);
