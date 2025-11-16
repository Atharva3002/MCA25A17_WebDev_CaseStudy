const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Store all image elements
const imgElements = Array.from(gallery.getElementsByTagName("img"));
const imgSrcs = imgElements.map(img => img.src);
let currentIndex = 0;

// Event delegation: open modal on thumbnail click
gallery.addEventListener("click", function(e) {
    const img = e.target.closest("img");
    if (img) {
        currentIndex = parseInt(img.dataset.index, 10);
        openModal(currentIndex);
    }
});

function openModal(index) {
    modal.classList.add("show");
    modalImg.src = imgSrcs[index];
    modalImg.alt = imgElements[index].alt;
}

function closeModal() {
    modal.classList.remove("show");
    // Animation handled by CSS
}

// Navigation
prevBtn.addEventListener("click", function() {
    currentIndex = (currentIndex - 1 + imgSrcs.length) % imgSrcs.length;
    openModal(currentIndex);
});
nextBtn.addEventListener("click", function() {
    currentIndex = (currentIndex + 1) % imgSrcs.length;
    openModal(currentIndex);
});

// Close modal on close button
closeBtn.addEventListener("click", closeModal);

// Close modal on outside click
modal.addEventListener("click", function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Optional: keyboard navigation
document.addEventListener("keydown", function(e) {
    if (!modal.classList.contains("show")) return;
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "Escape") closeModal();
});
