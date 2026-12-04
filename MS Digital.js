
console.log("Bienvenue chez MS Digital !");

document.addEventListener("DOMContentLoaded", function () {
    console.log("Le site MS Digital est chargé.");
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const telephone = document.getElementById("telephone").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    // Remplace par ton véritable numéro WhatsApp
    const numeroWhatsApp = "221785243436";;

    const texte =
        "Bonjour MS Digital !\n\n" +
        "Nom : " + nom + "\n" +
        "Email : " + email + "\n" +
        "Téléphone : " + telephone + "\n" +
        "Service : " + service + "\n" +
        "Projet : " + message;

    const url = "https://wa.me/" +
        numeroWhatsApp + "?text=" +
        encodeURIComponent(texte);

    window.open(url, "_blank");
});

/* EFFET 3D DES CARTES */

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    card.addEventListener("pointermove", event => {

        if (event.pointerType !== "mouse") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 7;
        const rotateX = -((y - centerY) / centerY) * 7;

        card.style.setProperty("--rotate-x", rotateX + "deg");
        card.style.setProperty("--rotate-y", rotateY + "deg");
        card.style.setProperty("--move-y", "-5px");

        card.style.setProperty(
            "--mouse-x",
            (x / rect.width * 100) + "%"
        );

        card.style.setProperty(
            "--mouse-y",
            (y / rect.height * 100) + "%"
        );

    });

    card.addEventListener("pointerleave", () => {

        card.style.setProperty("--rotate-x", "0deg");
        card.style.setProperty("--rotate-y", "0deg");
        card.style.setProperty("--move-y", "0px");

    });

});

// COMPTEURS ANIMÉS

const animatedCounters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 1500;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const value = Math.floor(progress * target);
                counter.textContent = value;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
            observer.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

animatedCounters.forEach(counter => {
    counterObserver.observe(counter);
});

// ANIMATION AU DEFILEMENT
const reveals = document.querySelectorAll('.reveal');

function revealSections() {
    reveals.forEach(section => {
        const position = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (position < windowHeight - 100) {
            section.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

// BOUTON RETOUR EN HAUT
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Ouvrir et fermer le menu
menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
});

// Fermer le menu après un clic sur un lien
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });
});
