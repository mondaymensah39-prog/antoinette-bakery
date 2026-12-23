
// WELCOME MESSAGE

console.log("Welcome to Anette Bakery & Decor!");


// NAVIGATION MENU

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("You clicked: " + link.textContent);

    });

});


// SERVICE CARDS

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(function(card) {

    card.addEventListener("click", function() {

        console.log("You selected: " + card.querySelector("h3").textContent);

    });

});

// ORDER FORM

const orderForm = document.getElementById("order-form");


orderForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // GET CUSTOMER INFORMATION

    const customerName = document.getElementById("customer-name").value;

    const customerPhone = document.getElementById("customer-phone").value;

    const selectedService = document.getElementById("service").value;

    const orderDetails = document.getElementById("order-details").value;


    // BUSINESS WHATSAPP NUMBER

    const businessNumber = "233552869641";


    // CREATE WHATSAPP MESSAGE

    const message = `Hello Anette Bakery & Decor!

My name is ${customerName}.

My phone number is ${customerPhone}.

I would like to order: ${selectedService}.

Order details: ${orderDetails}`;


    // CREATE WHATSAPP LINK

    const whatsappURL = `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;


    // OPEN WHATSAPP

    window.open(whatsappURL, "_blank");

});

// AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
// MOBILE MENU FUNCTIONALITY


const menuToggle = document.getElementById("menu-toggle");

const mainNav = document.getElementById("main-nav");


if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function() {

        const menuOpened = mainNav.classList.toggle("active");

        console.log("Menu opened:", menuOpened);

    });

    // CLOSE MENU WHEN A LINK IS CLICKED

    const mobileNavLinks = mainNav.querySelectorAll("a");

    mobileNavLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            mainNav.classList.remove("active");

        });

    });

} else {

    console.log("Menu button or navigation was not found!");

}

// AUTOMATIC IMAGE SLIDESHOW FUNCTION

function startAutoSlideshow(containerSelector, slideSelector) {

    const slideshow = document.querySelector(containerSelector);

    if (!slideshow) return;

    const slides = slideshow.querySelectorAll(slideSelector);

    if (slides.length < 2) return;

    let currentIndex = 0;


    setInterval(function() {

        // HIDE THE CURRENT IMAGE

        slides[currentIndex].classList.remove("active");


        // MOVE TO THE NEXT IMAGE

        currentIndex = (currentIndex + 1) % slides.length;


        // SHOW THE NEXT IMAGE

        slides[currentIndex].classList.add("active");


    }, 4000);

}


// HOMEPAGE SLIDESHOW

startAutoSlideshow(".hero-slideshow", ".hero-slide");


// GALLERY SLIDESHOW

startAutoSlideshow(".gallery-slideshow", ".gallery-slide");

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "#about, #meet-ceo, #services, #gallery, #contact, .service-card"
);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    revealElements.forEach(function(element) {

        element.classList.add("js-reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function(element) {

        element.classList.add("is-visible");

    });

}

// BACK TO TOP FUNCTIONALITY

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {

    // SHOW BUTTON WHEN VISITOR SCROLLS DOWN

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {

            backToTopButton.classList.add("show");

        } else {

            backToTopButton.classList.remove("show");

        }

    });


    // TAKE VISITOR BACK TO THE TOP

    backToTopButton.addEventListener("click", function() {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
