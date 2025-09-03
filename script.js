// Handle contact form submission

document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault();

  alert("Thank you! Your message has been sent.");

});

// Smooth scroll for footer "Back to Top" button

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});