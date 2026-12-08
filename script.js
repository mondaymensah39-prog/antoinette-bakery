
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

document.getElementById("year").textContent = new Date().getFullYear()