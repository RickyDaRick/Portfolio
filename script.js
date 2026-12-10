window.addEventListener("load", alignHeading);
window.addEventListener("resize", alignHeading);
function alignHeading() {
  if (document.getElementById("projects")) {
    if (window.innerWidth < 770) {
      document.getElementById("projects").style.marginLeft = "0px";
      document.getElementById("projects").style.textAlign = "center";
    } else {
      document.getElementById("projects").style.textAlign = "left";
      document.getElementById("projects").style.marginLeft =
        `${document.querySelector(".projects div").getBoundingClientRect().left}px`;
    }
    document.querySelectorAll(".projects div").forEach((card) => {
      if (card.querySelector("#description")) {
        let availableHeight = card.offsetHeight - 270;
        card.querySelector("#description").style.maxHeight =
          availableHeight + "px";
        card.querySelector("#description").style.overflow = "hidden";
      }
    });
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("overlay");
  const TackleTanks = document.getElementById("TackleTanks");
  const AkimboAce = document.getElementById("AkimboAce");
  const Dogfight2000 = document.getElementById("Dogfight2000");
  const BEST = document.getElementById("BEST");
  const Charybdis = document.getElementById("Charybdis");
  document.querySelector("nav").addEventListener("click", (event) => {
    if (!event.target.matches("a")) {
      document.querySelector("nav ul").classList.toggle("open");
    }
  });
  document.querySelectorAll("nav ul li a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelector("nav ul").classList.remove("open");
      link.blur();
    });
  });
  if (overlay) {
    overlay.addEventListener("click", function () {
      window.location.href = "AboutMe.html";
    });
  }
  if (TackleTanks) {
    TackleTanks.addEventListener("click", function () {
      window.location.href = "TackleTanks.html";
    });
  }
  if (AkimboAce) {
    AkimboAce.addEventListener("click", function () {
      window.location.href = "AkimboAce.html";
    });
  }
  if (BEST) {
    BEST.addEventListener("click", function () {
      window.location.href = "BEST.html";
    });
  }
  if (Charybdis) {
    Charybdis.addEventListener("click", function () {
      window.location.href = "Charybdis.html";
    });
  }
  if (Dogfight2000) {
    Dogfight2000.addEventListener("click", function () {
      window.location.href = "Dogfight2000.html";
    });
  }
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const galleryImages = document.querySelectorAll(
    ".mainImg, .mainImg2, #left img",
  );
  galleryImages.forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      console.log("Image clicked:", img.src);
      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightbox.classList.add("active");
      }
    });
  });
  if (lightbox) {
    lightbox.addEventListener("click", () => {
      lightbox.classList.remove("active");
    });
  }
});
