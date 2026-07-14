// ===============================
// Local Service Finder
// app.js
// ===============================

// Welcome Message
window.addEventListener("load", () => {
    console.log("Local Service Finder Loaded Successfully");
});

// -------------------------------
// Search Service
// -------------------------------

function searchService() {

    let input = document.getElementById("search");

    if (!input) return;

    let value = input.value.trim().toLowerCase();

    if (value === "") {
        alert("Please enter a service.");
        return;
    }

    localStorage.setItem("searchService", value);

    window.location.href = "services.html";
}

// -------------------------------
// Dark Mode
// -------------------------------

const darkBtn = document.getElementById("darkMode");

if (darkBtn) {

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

    });

}

// Load Theme

window.onload = () => {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

    }

};

// -------------------------------
// Book Button
// -------------------------------

const buttons = document.querySelectorAll(".book-btn");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        const service = this.dataset.service;

        localStorage.setItem("selectedService", service);

        window.location.href = "booking.html";

    });

});

// -------------------------------
// Smooth Scroll
// -------------------------------

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// -------------------------------
// Current Year
// -------------------------------

const year = document.getElementById("year");

if (year) {

    year.innerHTML = new Date().getFullYear();

}