// Initialize Bootstrap tooltips
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile navbar if open
            const navbarToggler = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if(navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
});

// Newsletter subscription
document.addEventListener('DOMContentLoaded', function() {
    const subscribeBtn = document.getElementById('subscribe-btn');
    if(subscribeBtn) {
        subscribeBtn.addEventListener('click', function() {
            const emailInput = document.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if(email && email.includes('@')) {
                alert(`Thank you for subscribing with ${email}! You'll receive Nepal travel tips and updates soon.`);
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if(window.scrollY > 100) {
        navbar.classList.add('shadow');
    } else {
        navbar.classList.remove('shadow');
    }
    
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    if(backToTop) {
        if(window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
});

// Carousel quote animation
const carousel = document.getElementById('nepalCarousel');
if (carousel) {
    carousel.addEventListener('slide.bs.carousel', function (event) {
        // Remove animation class from all quotes
        document.querySelectorAll('.quote-text').forEach(quote => {
            quote.classList.remove('quote-animate');
        });
        
        // Add animation class to active slide quote after a small delay
        setTimeout(() => {
            const activeSlide = carousel.querySelector('.carousel-item.active');
            const quote = activeSlide.querySelector('.quote-text');
            if (quote) {
                quote.classList.add('quote-animate');
            }
        }, 300);
    });
}

// Pause carousel on hover for better user experience
const heroCarousel = document.querySelector('.hero-carousel');
const nepaliCarousel = document.getElementById('nepalCarousel');

if (nepaliCarousel) {
    const carouselInstance = new bootstrap.Carousel(nepaliCarousel);
    
    heroCarousel.addEventListener('mouseenter', function() {
        carouselInstance.pause();
    });
    
    heroCarousel.addEventListener('mouseleave', function() {
        carouselInstance.cycle();
    });
}

// Add animation to quote on page load
document.addEventListener('DOMContentLoaded', function() {
    const activeQuote = document.querySelector('.carousel-item.active .quote-text');
    if (activeQuote) {
        activeQuote.classList.add('quote-animate');
    }
    
    // Load featured packages
    loadFeaturedPackages();
});

// Featured packages data
const featuredPackages = [
    {
        id: 1,
        title: "Everest Base Camp Trek",
        location: "Sagarmatha Zone",
        image: "images/everest.jpg",
        duration: "14 Days",
        price: "$1,299",
        rating: 4.7,
        description: "Trek to the foot of the world's highest mountain. Experience Sherpa culture and breathtaking Himalayan views.",
        category: "elite"
    },
    {
        id: 2,
        title: "Annapurna Circuit",
        location: "Annapurna Region",
        image: "images/annapurna.jpg",
        duration: "18 Days",
        price: "$1,499",
        rating: 4.8,
        description: "A diverse trek crossing the high Thorong La Pass (5,416m) with spectacular mountain views.",
        category: "elite"
    },
    {
        id: 3,
        title: "Chitwan Wildlife Safari",
        location: "Chitwan National Park",
        image: "images/chitwan.jpg",
        duration: "5 Days",
        price: "$799",
        rating: 4.9,
        description: "Experience jungle safaris, elephant rides, and rare wildlife spotting in Nepal's premier national park.",
        category: "wildlife"
    }
];

// Load featured packages to homepage
function loadFeaturedPackages() {
    const packagesContainer = document.getElementById('featuredPackages');
    if(!packagesContainer) return;
    
    packagesContainer.innerHTML = '';
    
    featuredPackages.forEach(pkg => {
        const ratingStars = getRatingStars(pkg.rating);
        
        const packageHTML = `
            <div class="col-lg-4 col-md-6">
                <div class="tour-card">
                    <img src="${pkg.image}" alt="${pkg.title}">
                    <div class="card-body">
                        <h4>${pkg.title}</h4>
                        <div class="location">${pkg.location}</div>
                        <div class="rating">
                            ${ratingStars}
                            <span class="ms-2">${pkg.rating} (${Math.floor(Math.random() * 200) + 100} reviews)</span>
                        </div>
                        <p class="mt-2">${pkg.description}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div class="price">${pkg.price} <span class="text-muted fs-6">/person</span></div>
                            <div>${pkg.duration}</div>
                        </div>
                        <a href="booking.html?package=${pkg.id}" class="btn btn-nepal w-100 mt-3">Book Now</a>
                    </div>
                </div>
            </div>
        `;
        
        packagesContainer.innerHTML += packageHTML;
    });
}

// Helper function to generate rating stars
function getRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for(let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if(hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for(let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Create back to top button
document.addEventListener('DOMContentLoaded', function() {
    const backToTopBtn = document.createElement('a');
    backToTopBtn.href = '#home';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);
});