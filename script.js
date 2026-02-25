// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Initialize Animation
window.addEventListener('load', () => {
    
    // Timeline for the Hero Zoom Effect
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "+=150%", // Scroll distance to complete animation
            scrub: 1,      // Smooth scrubbing
            pin: true,     // Pin the hero section
            // markers: true // Debug markers (remove in production)
        }
    });

    // 1. Zoom into the letter "A"
    // We scale the whole text container but transform origin to the "A"
    const zoomTarget = document.querySelector("#zoom-target");
    const heroText = document.querySelector(".hero-text");
    
    // Calculate transform origin based on "A"'s position relative to the text container
    // For simplicity in this specific design, we can try centering the scaling on the "a"
    // or just scaling the "a" itself and fading others out. 
    
    // Strategy: Scale the entire text block massively, focusing on the right side where "a" is.
    
    const chars = document.querySelectorAll('.char:not(#zoom-target)');
    
    tl.to(chars, {
        opacity: 0,
        y: -50,
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.in"
    }, 0)
    .to(heroText, {
        scale: 50,           // Massive scale
        xPercent: -42,        // Move left to keep "A" roughly centered (tuning required)
        yPercent: 0,
        ease: "power2.inOut",
        duration: 2
    }, 0)
    .to("#zoom-target", {
        color: "#ffffff", // Brighten the "A" as we go in
        duration: 1
    }, 0)
    
    // 2. Fade in the content
    .to("#hero", {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.5
    }, "-=0.5")
    .to("#about", {
        opacity: 1,
        duration: 0.5
    }, "-=0.5");

    // Standard reveal animations for other sections
    const sections = ["#skills", "#works", "#contact"];
    sections.forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power3.out"
        });
    });

});
