const lightbox = document.querySelector(".lightbox");
const largeImage = lightbox.querySelector("img");
const imageTitle = lightbox.querySelector("h2");

if (typeof lightbox.showModal === "function") {
  for (const link of document.querySelectorAll(".image-link")) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const title = document.getElementById(link.getAttribute("aria-labelledby"));
      imageTitle.textContent = title.textContent;
      largeImage.alt = link.querySelector("img").alt;
      largeImage.src = link.href;
      lightbox.showModal();
    });
  }
}
