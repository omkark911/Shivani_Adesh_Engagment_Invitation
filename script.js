const enventdate = "2027-01-02T08:00:00+05:30";
const translations = {
  mr: {
    pageTitle: "साखरपुडा सोहळा | शिवानी आणि आदेश",
    brand: "शुभमंगल",
    navDetails: "सोहळ्याची माहिती",
    blessing: "॥ श्री गणेशाय नमः ॥",
    eyebrow: "एका नव्या प्रवासाची मंगल सुरुवात",
    heroTitle: "साखरपुडा सोहळा",
    heroSubtitle: "दोन मनांचा, दोन कुटुंबांचा सुंदर मिलाफ…",
    shivani: "शिवानी काळे",
    adesh: "आदेश राऊत",
    inviteLine:
      "यांच्या साखरपुड्याच्या मंगल क्षणी आपली उपस्थिती प्रार्थनीय आहे.",
    viewDetails: "सोहळ्याची माहिती पाहा",
    photoCaption: "एक सुंदर सुरुवात",
    countdownKicker: "आता प्रतीक्षा फक्त त्या खास दिवसाची…",
    countdownTitle: "२ जानेवारी २०२७, शनिवार सकाळी ०८:०० वाजता",
    days: "दिवस",
    hours: "तास",
    minutes: "मिनिटे",
    seconds: "सेकंद",
    countdownNote: "आनंदाच्या क्षणांची उलटी गणती",
    detailsKicker: "आपणास सस्नेह निमंत्रण",
    detailsTitle: "सोहळ्याची माहिती",
    dateLabel: "दिनांक",
    dateValue: "२ जानेवारी २०२७",
    dayValue: "शनिवार",
    venueLabel: "स्थळ",
    venueValue: "कोल्हापूर",
    venueNote: "अचूक स्थळ लवकरच कळविण्यात येईल",
    tbd: "तपशील लवकरच",
    timeLabel: "वेळ",
    timeValue: "लवकरच कळविण्यात येईल",
    timeNote: "वेळेचा तपशील लवकरच कळवू",
    monthStamp: "जानेवारी",
    galleryKicker: "नव्या प्रवासाची सुरुवात काही गोड क्षणांसोबत…",
    galleryTitle: "आमच्या खास आठवणी",
    // galleryIntro: "या नव्या प्रवासाची सुरुवात काही गोड क्षणांसोबत…",
    // demoNote: "ही प्रातिनिधिक छायाचित्रे आहेत. खरी छायाचित्रे मिळाल्यावर येथे जोडली जातील.",
    welcomeKicker: "आपली उपस्थिती अमूल्य",
    welcomeTitle: "आपण यावे, आशीर्वाद द्यावेत…",
    welcomeText:
      "आमच्या आयुष्यातील या आनंदाच्या क्षणी आपली उपस्थिती आणि शुभाशीर्वाद लाभावेत, हीच मनापासून इच्छा. आपल्या सहवासाने हा दिवस अधिक सुंदर होईल.",
    footerBlessing: "॥ मंगलमय शुभारंभ ॥",
    galleryCaptions: [
      "हसऱ्या आठवणी",
      "सोबतचा सुंदर क्षण",
      "आनंदाची चाहूल",
      "नव्या प्रवासाची सुरुवात",
    ],
    countdownComplete: "आजचा दिवस खास आहे!",
  },
  en: {
    pageTitle: "Engagement Celebration | Shivani & Adesh",
    brand: "Auspicious Beginnings",
    navDetails: "Event details",
    // blessing: "|| Shri Ganeshaya Namah ||",
    eyebrow: "The beautiful beginning of a new journey",
    heroTitle: "Engagement Celebration",
    heroSubtitle: "Two hearts, two families, one beautiful celebration…",
    shivani: "Shivani Kale",
    adesh: "Adesh Raut",
    inviteLine:
      "Your presence is warmly requested as we celebrate their engagement.",
    viewDetails: "Explore event details",
    photoCaption: "A beautiful beginning",
    countdownKicker: "The wait is for that special day…",
    countdownTitle: "2 January 2027, Saturday 8:00 AM",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    countdownNote: "2 January 2027 • Saturday",
    detailsKicker: "With warm regards, you are invited",
    detailsTitle: "Event details",
    dateLabel: "Date",
    dateValue: "2 January 2027",
    dayValue: "Saturday",
    venueLabel: "Venue",
    venueValue: "Kolhapur",
    venueNote: "Exact venue to be announced",
    tbd: "Details soon",
    timeLabel: "Time",
    timeValue: "To be announced",
    timeNote: "The timing will be shared soon",
    monthStamp: "January",
    galleryKicker: "A new journey begins with moments worth keeping…",
    galleryTitle: "Our little collection of memories",
    // galleryIntro: "A new journey begins with moments worth keeping…",
    // demoNote: "These are sample photos for the preview. The couple’s actual photos will be added here later.",
    welcomeKicker: "Your presence means the world",
    welcomeTitle: "Please join us and bless the couple…",
    welcomeText:
      "It would mean so much to have you with us as we celebrate this joyful moment in our lives. Your presence and blessings will make the day even more special.",
    footerBlessing: "|| A joyful new beginning ||",
    galleryCaptions: [
      "Smiles to remember",
      "A lovely moment together",
      "A little hint of joy",
      "The start of a new journey",
    ],
    countdownComplete: "The special day is here!",
  },
};

// Add as many entries as you like. Put each image inside assets/gallery/ and add its path here.
const galleryPhotos = [
  {
    src: "assets/gallery/demo-couple-05.jpeg",
    alt: "Demo couple smiling together",
  },
  {
    src: "assets/gallery/demo-couple-02.jpeg",
    alt: "Demo couple sharing a joyful moment",
  },
  { src: "assets/gallery/demo-couple-03.jpeg", alt: "Demo couple portrait" },
  {
    src: "assets/gallery/demo-couple-04.jpeg",
    alt: "Demo couple in a traditional setting",
  },
];

let currentLanguage = "mr";
let activePhotoIndex = 0;
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
let revealObserver;

function setupScrollReveal() {
  document.documentElement.classList.add("reveal-ready");
  const targets = document.querySelectorAll(
    ".section-heading, .detail-card, .gallery-item, .welcome-card",
  );

  if (!("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px" },
    );
  }

  targets.forEach((element) => {
    if (!element.hasAttribute("data-reveal")) {
      element.setAttribute("data-reveal", "");
      revealObserver.observe(element);
    }
  });
}

function renderGallery() {
  const captions = translations[currentLanguage].galleryCaptions;
  galleryGrid.innerHTML = "";
  galleryPhotos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = "gallery-item";
    button.type = "button";
    button.setAttribute(
      "aria-label",
      `${captions[index % captions.length]} — open photo`,
    );
    button.innerHTML = `
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
      <span class="gallery-heart" aria-hidden="true">♥</span>
      <span class="gallery-caption">${captions[index % captions.length]}</span>
    `;
    button.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(button);
  });
}

function setLanguage(language) {
  if (!translations[language]) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = translations[language].pageTitle;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key] !== undefined)
      element.textContent = translations[language][key];
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    const selected = button.dataset.lang === language;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderGallery();
  setupScrollReveal();
  if (lightbox.classList.contains("open")) updateLightbox();
}

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

function updateCountdown() {
  // Counts down to the beginning of the date in India; the actual event time is still TBD.
  const eventDate = new Date(enventdate);
  const now = new Date();
  let remaining = eventDate.getTime() - now.getTime();
  const ids = ["days", "hours", "minutes", "seconds"];
  if (remaining <= 0) {
    ids.forEach((id) => (document.getElementById(id).textContent = "0"));
    document.querySelector(".countdown-note").textContent =
      translations[currentLanguage].countdownComplete;
    return;
  }
  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000),
  ];
  ids.forEach((id, index) => {
    const element = document.getElementById(id);
    const nextValue = String(values[index]).padStart(2, "0");
    if (element.textContent === nextValue) return;
    element.textContent = nextValue;
    element.classList.remove("tick");
    void element.offsetWidth;
    element.classList.add("tick");
  });
}

function openLightbox(index) {
  activePhotoIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lightboxClose").focus();
}
function updateLightbox() {
  const photo = galleryPhotos[activePhotoIndex];
  const captions = translations[currentLanguage].galleryCaptions;
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = captions[activePhotoIndex % captions.length];
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function moveLightbox(direction) {
  activePhotoIndex =
    (activePhotoIndex + direction + galleryPhotos.length) %
    galleryPhotos.length;
  lightboxImage.style.opacity = "0";
  lightboxImage.style.transform = "scale(0.97)";
  window.setTimeout(() => {
    updateLightbox();
    lightboxImage.style.opacity = "1";
    lightboxImage.style.transform = "scale(1)";
  }, 140);
}

document
  .getElementById("lightboxClose")
  .addEventListener("click", closeLightbox);
document
  .getElementById("lightboxPrev")
  .addEventListener("click", () => moveLightbox(-1));
document
  .getElementById("lightboxNext")
  .addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

setLanguage("mr");
updateCountdown();
setupScrollReveal();
window.setInterval(updateCountdown, 1000);
