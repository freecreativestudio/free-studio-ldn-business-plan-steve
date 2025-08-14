// free.studio Business Plan Interactive Logic

// Membership pricing benchmarks data
const benchmarks = [
    { name: "Second Home", price: 250, tier: "Mid-Market" },
    { name: "The Greenhouse N16", price: 275, tier: "Mid-Market" },
    { name: "Creative Works Dedicated", price: 276, tier: "Mid-Market" },
    { name: "Camden Collective", price: 300, tier: "Mid-Market" },
    { name: "free.studio TARGET", price: 300, tier: "Mid-Market", highlight: true },
    { name: "Work.Life", price: 350, tier: "Mid-Premium" },
    { name: "Servcorp Dedicated (Mayfair)", price: 359, tier: "Premium" },
    { name: "Fora Roam", price: 450, tier: "Mid-Premium" },
    { name: "Fora Owned", price: 700, tier: "Premium" },
    { name: "Fora Office", price: 850, tier: "Premium" }
];

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Populate benchmark grid
    const benchmarkGrid = document.getElementById('benchmarkGrid');
    if (benchmarkGrid) {
        benchmarks.forEach(space => {
            const div = document.createElement('div');
            div.classList.add('benchmark-item');
            if (space.highlight) div.classList.add('highlight');

            div.innerHTML = `
                <div class="benchmark-price">£${space.price}</div>
                <div class="benchmark-name">${space.name}</div>
            `;
            benchmarkGrid.appendChild(div);
        });
    }

    // Membership calculator interactions
    const slider = document.getElementById('memberSlider');
    const memberCount = document.getElementById('memberCount');
    const monthlyRevenue = document.getElementById('monthlyRevenue');
    const annualRevenue = document.getElementById('annualRevenue');
    const breakEvenStatus = document.getElementById('breakEvenStatus');

    function updateCalculator() {
        const members = parseInt(slider.value);
        memberCount.textContent = members;
        const monthly = members * 300;
        const annual = monthly * 12;
        monthlyRevenue.textContent = `£${monthly.toLocaleString()}`;
        annualRevenue.textContent = `£${annual.toLocaleString()}`;
        
        if (members >= 34) {
            breakEvenStatus.textContent = '✓ PROFITABLE';
            breakEvenStatus.style.color = '#FF6600';
        } else {
            breakEvenStatus.textContent = '⚠ BELOW BREAK-EVEN';
            breakEvenStatus.style.color = '#777C7C';
        }
    }

    if (slider) {
        slider.addEventListener('input', updateCalculator);
        updateCalculator(); // Initialize
    }

    // Smooth scrolling for nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });

    // Mobile hamburger menu
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('open');
        });
    }

    // Intersection Observer for nav highlighting
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
        rootMargin: '-50% 0px -50% 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

});
