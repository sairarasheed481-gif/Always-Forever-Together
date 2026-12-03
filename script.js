let currentPage = 0;

const pages = document.querySelectorAll(".page");

const pageNumber = document.getElementById("pageNumber");

const backButton = document.querySelector(".back");

const nextButton = document.getElementById("nextBtn");

function showPage(index) {

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    currentPage = index;

    pageNumber.innerText =
        "0" + (currentPage + 1) + " / 08";

    backButton.style.visibility =
        currentPage === 0 ? "hidden" : "visible";

    nextButton.style.visibility =
        currentPage === pages.length - 1
        ? "hidden" : "visible";
}

function nextPage() {

    if (currentPage < pages.length - 1) {

        showPage(currentPage + 1);

    }

}

function prevPage() {

    if (currentPage > 0) {

        showPage(currentPage - 1);

    }

}

function restart() {

    showPage(0);

}

// Floating hearts animation

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.getElementById("hearts")
        .appendChild(heart);

    setTimeout(function() {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 600);

// Start website

showPage(0);