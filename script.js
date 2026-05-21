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

// Handle Section Box Clicks
function handleSectionClick(section, documents) {
    const modal = document.getElementById('documentModal');
    const modalContent = document.getElementById('modalContent');
    
    // Show a document selection page for all portfolio sections.
    let content = `
        <h2 class="text-3xl font-serif mb-6 text-white">${getSectionTitle(section)}</h2>
        <p class="text-neutral-400 mb-8">Choose a document to open:</p>
        <div class="space-y-4">
    `;
    
    documents.forEach(doc => {
        const fileName = doc.split('/').pop();
        const fileIcon = getFileIcon(doc);
        content += `
            <div class="document-item" onclick="openDocument('${doc}')">
                ${fileIcon}
                <div>
                    <p class="text-white font-light">${fileName}</p>
                    <p class="text-xs text-neutral-500 mt-1">${getFileType(doc)}</p>
                </div>
            </div>
        `;
    });
    
    content += `</div>`;
    modalContent.innerHTML = content;
    modal.classList.remove('hidden');
}

function closeDocumentModal() {
    const modal = document.getElementById('documentModal');
    modal.classList.add('hidden');
}

function openDocument(filePath) {
    window.open(filePath, '_blank');
    closeDocumentModal();
}

function getSectionTitle(section) {
    const titles = {
        'scratch': 'Scratch',
        'fusion360': 'Fusion 360',
        'mitapp': 'MIT App Inventor',
        'tinkercad': 'Tinkercad',
        'comphard': 'Computational Hardware',
        'django': 'Django App Development',
        'iot': 'IOT Assignment',
        'android': 'Android App Development',
        'myproject': 'My Project'
    };
    return titles[section] || 'Documents';
}

function getFileIcon(filePath) {
    let icon = '📄';
    if (filePath.endsWith('.pdf')) {
        icon = '📕';
    } else if (filePath.endsWith('.docx')) {
        icon = '📝';
    } else if (filePath.endsWith('.zip')) {
        icon = '📦';
    } else if (filePath.endsWith('.jpg') || filePath.endsWith('.png')) {
        icon = '🖼️';
    }
    return `<span class="text-3xl mr-4">${icon}</span>`;
}

function getFileType(filePath) {
    if (filePath.endsWith('.pdf')) {
        return 'PDF Document';
    } else if (filePath.endsWith('.docx')) {
        return 'Word Document';
    } else if (filePath.endsWith('.zip')) {
        return 'Compressed Archive';
    } else if (filePath.endsWith('.jpg') || filePath.endsWith('.png')) {
        return 'Image File';
    }
    return 'File';
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('documentModal');
    if (event.target === modal) {
        closeDocumentModal();
    }
});

