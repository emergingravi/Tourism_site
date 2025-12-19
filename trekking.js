// Trekking packages data based on the provided list
const trekkingPackages = [
    // Elite Trekking (High Altitude & Iconic)
    {
        id: 1,
        title: "Everest Base Camp (Khumbu)",
        category: "elite",
        image: "images/everest.jpg",
        duration: "14-16 Days",
        maxAltitude: "5,545m (EBC)",
        difficulty: "Challenging",
        bestSeason: "Mar-May, Sep-Nov",
        price: "$1,299 - $1,899",
        rating: 4.8,
        description: "The world's most famous trek to the foot of Mt. Everest (8,848m). Experience Sherpa culture, visit Tengboche Monastery, and witness breathtaking Himalayan views.",
        highlights: [
            "Kalapatthar sunrise view of Everest",
            "Visit Tengboche Monastery",
            "Explore Namche Bazaar",
            "Cross Hillary Suspension Bridge",
            "Experience Sherpa culture"
        ],
        itinerary: [
            "Day 1-2: Arrival in Kathmandu, flight to Lukla",
            "Day 3-5: Trek to Namche Bazaar, acclimatization",
            "Day 6-10: Trek to Dingboche and Lobuche",
            "Day 11-12: Everest Base Camp and Kalapatthar",
            "Day 13-14: Return trek to Lukla, flight to Kathmandu"
        ]
    },
    {
        id: 2,
        title: "Annapurna Circuit",
        category: "elite",
        image: "images/annapurna.jpg",
        duration: "15-18 Days",
        maxAltitude: "5,416m (Thorong La)",
        difficulty: "Challenging",
        bestSeason: "Mar-May, Sep-Nov",
        price: "$1,199 - $1,699",
        rating: 4.7,
        description: "A diverse trek crossing the high Thorong La Pass (5,416m) with spectacular views of Annapurna, Dhaulagiri, and Manaslu ranges.",
        highlights: [
            "Cross Thorong La Pass (5,416m)",
            "Visit Muktinath Temple",
            "Natural hot springs at Tatopani",
            "Poon Hill sunrise view",
            "Diverse landscapes from subtropical to alpine"
        ]
    },
    {
        id: 3,
        title: "Manaslu Circuit",
        category: "elite",
        image: "images/manaslu.jpg",
        duration: "14-16 Days",
        maxAltitude: "5,106m (Larkya La)",
        difficulty: "Challenging",
        bestSeason: "Mar-May, Sep-Nov",
        price: "$1,399 - $1,999",
        rating: 4.9,
        description: "A rugged, remote trek circling the world's 8th highest peak (8,163m) through traditional villages and untouched landscapes."
    },
    {
        id: 4,
        title: "Upper Mustang",
        category: "elite",
        image: "images/mustang.jpg",
        duration: "12-14 Days",
        maxAltitude: "4,200m",
        difficulty: "Moderate",
        bestSeason: "Mar-Nov",
        price: "$1,599 - $2,199",
        rating: 4.6,
        description: "A high-altitude desert trek into the 'Forbidden Kingdom' with ancient caves, monasteries, and Tibetan culture."
    },
    
    // Short Hikes & Nature Walks (3–7 Days)
    {
        id: 5,
        title: "Poon Hill (Ghorepani)",
        category: "short",
        image: "images/poonhill.jpg",
        duration: "4-5 Days",
        maxAltitude: "3,210m",
        difficulty: "Easy",
        bestSeason: "Year-round",
        price: "$399 - $599",
        rating: 4.5,
        description: "The classic 'sunrise hike' with panoramic views of Annapurna and Dhaulagiri mountains."
    },
    {
        id: 6,
        title: "Mardi Himal",
        category: "short",
        image: "images/mardi hima.jpg",
        duration: "5-7 Days",
        maxAltitude: "4,500m",
        difficulty: "Moderate",
        bestSeason: "Mar-May, Sep-Nov",
        price: "$499 - $799",
        rating: 4.7,
        description: "A trending ridge trek that brings you face-to-face with the sacred Machhapuchhre (Fishtail) mountain."
    },
    {
        id: 7,
        title: "Nagarkot & Dhulikhel",
        category: "short",
        image: "images/nagarkot.jpg",
        duration: "2-3 Days",
        maxAltitude: "2,175m",
        difficulty: "Easy",
        bestSeason: "Year-round",
        price: "$199 - $299",
        rating: 4.3,
        description: "Gentle hiking trails near Kathmandu famous for sunrise and sunset views of the Himalayas."
    },
    
    // Sacred Lakes & Spiritual Nature
    {
        id: 8,
        title: "Gosaikunda Lake",
        category: "lakes",
        image: "images/gosaikund.jpg",
        duration: "7-8 Days",
        maxAltitude: "4,380m",
        difficulty: "Moderate",
        bestSeason: "Mar-May, Sep-Nov",
        price: "$599 - $899",
        rating: 4.6,
        description: "A sacred alpine lake in Langtang National Park dedicated to Lord Shiva, visited by thousands of pilgrims during Janai Purnima."
    },
    {
        id: 9,
        title: "Tilicho Lake",
        category: "lakes",
        image: "images/tilicho lake.jpg",
        duration: "10-12 Days",
        maxAltitude: "4,919m",
        difficulty: "Challenging",
        bestSeason: "Apr-May, Sep-Oct",
        price: "$899 - $1,299",
        rating: 4.8,
        description: "One of the highest lakes in the world, located in the Annapurna region, with turquoise waters surrounded by snow-capped peaks."
    },
    
    // Wildlife & Jungle Exploration
    {
        id: 10,
        title: "Chitwan National Park Safari",
        category: "wildlife",
        image: "images/chitwan.jpg",
        duration: "3-5 Days",
        maxAltitude: "415m",
        difficulty: "Easy",
        bestSeason: "Oct-Mar",
        price: "$299 - $599",
        rating: 4.9,
        description: "UNESCO site famous for One-Horned Rhinos, tigers, and jungle safaris including elephant rides and canoe trips."
    },
    {
        id: 11,
        title: "Bardia National Park",
        category: "wildlife",
        image: "images/bardiya.jpg",
        duration: "4-6 Days",
        maxAltitude: "1,000m",
        difficulty: "Easy",
        bestSeason: "Oct-Apr",
        price: "$499 - $799",
        rating: 4.7,
        description: "A wilder, more remote park in western Nepal; the best place to spot Wild Royal Bengal Tigers."
    },
    
    // High-Adrenaline Adventure Sports
    {
        id: 12,
        title: "Pokhara Adventure Package",
        category: "adventure",
        image: "images/pokhara adventure.jpg",
        duration: "3-5 Days",
        maxAltitude: "1,590m",
        difficulty: "Easy",
        bestSeason: "Sep-May",
        price: "$299 - $699",
        rating: 4.8,
        description: "The 'Adventure Capital' — home to Paragliding, Zip-lining, Ultra-light flights, and mountain biking."
    },
    {
        id: 13,
        title: "Bhote Koshi Bungee & Rafting",
        category: "adventure",
        image: "images/bhote_koshi.jpg",
        duration: "2-3 Days",
        maxAltitude: "1,600m",
        difficulty: "Moderate",
        bestSeason: "Sep-Nov, Mar-May",
        price: "$199 - $399",
        rating: 4.6,
        description: "Experience one of the world's highest Bungee Jumps (160m) and extreme white-water rafting on the Bhote Koshi River."
    }
];

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load all trekking packages
    loadAllTrekkingPackages();
    
    // Load trek comparison table
    loadTrekComparisonTable();
    
    // Add filter functionality
    setupFilterButtons();
    
    // Add category card functionality
    setupCategoryCards();
    
    // Add subscription functionality
    const subscribeBtn = document.getElementById('trekking-subscribe');
    if(subscribeBtn) {
        subscribeBtn.addEventListener('click', function() {
            const emailInput = this.previousElementSibling;
            const email = emailInput.value;
            
            if(email && email.includes('@')) {
                alert(`Thank you for subscribing to trekking updates with ${email}!`);
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
    
    // Add smooth scrolling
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
            }
        });
    });
});

// Load all trekking packages with filtering
function loadAllTrekkingPackages(filter = 'all') {
    const container = document.getElementById('allTreks');
    if(!container) return;
    
    container.innerHTML = '';
    
    const filteredPackages = filter === 'all' 
        ? trekkingPackages 
        : trekkingPackages.filter(pkg => pkg.category === filter);
    
    filteredPackages.forEach(pkg => {
        const ratingStars = getRatingStars(pkg.rating);
        const difficultyClass = getDifficultyClass(pkg.difficulty);
        
        const packageHTML = `
            <div class="col-lg-4 col-md-6 mb-4" data-category="${pkg.category}">
                <div class="tour-card">
                    <img src="${pkg.image}" alt="${pkg.title}">
                    <div class="card-body">
                        <h4>${pkg.title}</h4>
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <span class="badge ${difficultyClass}">${pkg.difficulty}</span>
                            <span class="text-muted">${pkg.duration}</span>
                        </div>
                        <div class="rating mb-3">
                            ${ratingStars}
                            <span class="ms-2">${pkg.rating}</span>
                        </div>
                        <p class="mb-3">${pkg.description.substring(0, 120)}...</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div class="price">${pkg.price} <span class="text-muted fs-6">/person</span></div>
                            <div>
                                <button class="btn btn-sm btn-outline-nepal view-details" data-id="${pkg.id}">Details</button>
                                <a href="booking.html?package=${pkg.id}" class="btn btn-sm btn-nepal ms-2">Book Now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += packageHTML;
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const packageId = parseInt(this.getAttribute('data-id'));
            showPackageDetails(packageId);
        });
    });
}

// Load trek comparison table
function loadTrekComparisonTable() {
    const container = document.getElementById('trekComparison');
    if(!container) return;
    
    container.innerHTML = '';
    
    trekkingPackages.forEach(pkg => {
        const difficultyBadge = `<span class="difficulty-badge ${getDifficultyClass(pkg.difficulty)}">${pkg.difficulty}</span>`;
        const seasonBadge = `<span class="season-badge ${getSeasonClass(pkg.bestSeason)}">${pkg.bestSeason}</span>`;
        
        const rowHTML = `
            <tr>
                <td><strong>${pkg.title}</strong></td>
                <td>${pkg.duration}</td>
                <td>${pkg.maxAltitude}</td>
                <td>${difficultyBadge}</td>
                <td>${seasonBadge}</td>
                <td>${pkg.price}</td>
                <td>
                    <a href="booking.html?package=${pkg.id}" class="btn btn-sm btn-nepal">Book</a>
                    <button class="btn btn-sm btn-outline-nepal ms-1 view-details-table" data-id="${pkg.id}">Details</button>
                </td>
            </tr>
        `;
        
        container.innerHTML += rowHTML;
    });
    
    // Add event listeners to table detail buttons
    document.querySelectorAll('.view-details-table').forEach(button => {
        button.addEventListener('click', function() {
            const packageId = parseInt(this.getAttribute('data-id'));
            showPackageDetails(packageId);
        });
    });
}

// Show detailed package information
function showPackageDetails(packageId) {
    const pkg = trekkingPackages.find(p => p.id === packageId);
    if(!pkg) return;
    
    // Remove any existing expanded details
    const existingDetails = document.querySelector('.trek-details-expanded');
    if(existingDetails) {
        existingDetails.remove();
    }
    
    // Create expanded details section
    const detailsHTML = `
        <div class="trek-details-expanded show">
            <div class="row">
                <div class="col-lg-8">
                    <h3>${pkg.title}</h3>
                    <p class="lead">${pkg.description}</p>
                    
                    <div class="row mt-4">
                        <div class="col-md-6">
                            <div class="detail-item">
                                <h5><i class="fas fa-calendar-alt me-2"></i>Duration</h5>
                                <p>${pkg.duration}</p>
                            </div>
                            <div class="detail-item">
                                <h5><i class="fas fa-mountain me-2"></i>Maximum Altitude</h5>
                                <p>${pkg.maxAltitude}</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="detail-item">
                                <h5><i class="fas fa-tachometer-alt me-2"></i>Difficulty</h5>
                                <p><span class="badge ${getDifficultyClass(pkg.difficulty)}">${pkg.difficulty}</span></p>
                            </div>
                            <div class="detail-item">
                                <h5><i class="fas fa-sun me-2"></i>Best Season</h5>
                                <p>${pkg.bestSeason}</p>
                            </div>
                        </div>
                    </div>
                    
                    ${pkg.highlights ? `
                    <div class="detail-item">
                        <h5><i class="fas fa-star me-2"></i>Trek Highlights</h5>
                        <ul class="highlights-list">
                            ${pkg.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>
                
                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm">
                        <div class="card-body">
                            <h5 class="card-title">Quick Booking</h5>
                            <div class="mb-3">
                                <span class="h3 text-primary">${pkg.price}</span>
                                <span class="text-muted"> / person</span>
                            </div>
                            <div class="mb-3">
                                <div class="rating">
                                    ${getRatingStars(pkg.rating)}
                                    <span class="ms-2">${pkg.rating} Rating</span>
                                </div>
                            </div>
                            <a href="booking.html?package=${pkg.id}" class="btn btn-nepal w-100 mb-2">
                                <i class="fas fa-calendar-check me-2"></i>Book This Trek
                            </a>
                            <button class="btn btn-outline-nepal w-100" onclick="closeDetails()">
                                <i class="fas fa-times me-2"></i>Close Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            ${pkg.itinerary ? `
            <div class="mt-5">
                <h4><i class="fas fa-route me-2"></i>Sample Itinerary</h4>
                <div class="itinerary-timeline mt-4">
                    ${pkg.itinerary.map((day, index) => `
                        <div class="timeline-item">
                            <span class="day-badge">Day ${index + 1}</span>
                            <p class="mb-0">${day}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        </div>
    `;
    
    // Find the package card and insert details after it
    const packageCard = document.querySelector(`[data-id="${packageId}"]`).closest('.col-lg-4');
    packageCard.insertAdjacentHTML('afterend', detailsHTML);
    
    // Scroll to the details
    const detailsElement = document.querySelector('.trek-details-expanded');
    detailsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Close package details
function closeDetails() {
    const details = document.querySelector('.trek-details-expanded');
    if(details) {
        details.remove();
    }
}

// Setup filter buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter packages
            const filter = this.getAttribute('data-filter');
            loadAllTrekkingPackages(filter);
        });
    });
}

// Setup category cards
function setupCategoryCards() {
    const categoryButtons = document.querySelectorAll('.btn-category');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update filter buttons
            const filterButtons = document.querySelectorAll('[data-filter]');
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if(btn.getAttribute('data-filter') === category) {
                    btn.classList.add('active');
                }
            });
            
            // Filter packages
            loadAllTrekkingPackages(category);
            
            // Scroll to packages section
            document.getElementById('allTreks').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        });
    });
}

// Helper function to get rating stars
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

// Helper function to get difficulty class
function getDifficultyClass(difficulty) {
    switch(difficulty.toLowerCase()) {
        case 'easy': return 'difficulty-easy';
        case 'moderate': return 'difficulty-moderate';
        case 'challenging': return 'difficulty-challenging';
        case 'extreme': return 'difficulty-extreme';
        default: return 'difficulty-moderate';
    }
}

// Helper function to get season class
function getSeasonClass(season) {
    if(season.includes('Mar-May')) return 'season-spring';
    if(season.includes('Sep-Nov')) return 'season-autumn';
    if(season.includes('Dec-Feb')) return 'season-winter';
    return 'season-all';
}