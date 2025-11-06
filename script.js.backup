// ===== Data Storage =====
const attractionsData = [
    {
        id: 1,
        name: "Pindi Point",
        description: "Breathtaking panoramic views of the valley and mountains. Perfect spot for photography and enjoying nature's beauty.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500"
    },
    {
        id: 2,
        name: "Mall Road",
        description: "The heart of Murree with colonial architecture, shops, restaurants, and cafes. A bustling hub of activity and entertainment.",
        image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500"
    },
    {
        id: 3,
        name: "Patriata (New Murree)",
        description: "Famous for its cable car and chairlift rides offering stunning aerial views of the pine forests and valleys.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500"
    },
    {
        id: 4,
        name: "Kashmir Point",
        description: "One of the most scenic viewpoints in Murree with panoramic views of Kashmir Valley and snow-capped mountains.",
        image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=500"
    },
    {
        id: 5,
        name: "Ayubia National Park",
        description: "A protected forest area with hiking trails, chairlift rides, and diverse wildlife. Perfect for nature lovers and adventure seekers.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500"
    },
    {
        id: 6,
        name: "Nathia Gali",
        description: "A scenic hill station with lush green forests, hiking trails, and fresh mountain air. Famous for its natural beauty.",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=500"
    }
];

const hotelsData = [
    {
        id: 1,
        name: "Pearl Continental Hotel",
        price: 15000,
        contact: "+92 51 111 505 505",
        location: "Mall Road, Murree",
        category: "luxury"
    },
    {
        id: 2,
        name: "Murree Serena Hotel",
        price: 12000,
        contact: "+92 51 111 133 133",
        location: "The Mall, Murree",
        category: "luxury"
    },
    {
        id: 3,
        name: "Cecil Hotel",
        price: 8000,
        contact: "+92 51 9269200",
        location: "Mall Road, Murree",
        category: "mid"
    },
    {
        id: 4,
        name: "Shangrila Resort",
        price: 7000,
        contact: "+92 51 9269300",
        location: "Lower Topa, Murree",
        category: "mid"
    },
    {
        id: 5,
        name: "Hotel Grand Heights",
        price: 4500,
        contact: "+92 51 9269100",
        location: "Jhika Gali Road, Murree",
        category: "budget"
    },
    {
        id: 6,
        name: "Green View Hotel",
        price: 3500,
        contact: "+92 51 9269400",
        location: "Cart Road, Murree",
        category: "budget"
    }
];

const galleryImages = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        alt: "Murree Hills"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800",
        alt: "Mall Road"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800",
        alt: "Kashmir Point"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        alt: "Nature View"
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
        alt: "Forest Trail"
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800",
        alt: "Mountain Landscape"
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        alt: "Scenic Beauty"
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
        alt: "Mountain Peak"
    }
];

// ===== LocalStorage Functions =====
const storage = {
    getFavorites: () => {
        return JSON.parse(localStorage.getItem('favorites')) || [];
    },
    saveFavorites: (favorites) => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    },
    getMessages: () => {
        return JSON.parse(localStorage.getItem('messages')) || [];
    },
    saveMessages: (messages) => {
        localStorage.setItem('messages', JSON.stringify(messages));
    },
    getTheme: () => {
        return localStorage.getItem('theme') || 'light';
    },
    saveTheme: (theme) => {
        localStorage.setItem('theme', theme);
    }
};

// ===== Preloader =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
});

// ===== Navigation =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Sticky Navigation
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
    
    lastScroll = currentScroll;
});

// ===== Smooth Scroll =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const currentTheme = storage.getTheme();

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        storage.saveTheme('light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        storage.saveTheme('dark');
    }
});

// ===== Scroll to Top Button =====
const scrollToTop = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTop.classList.add('visible');
    } else {
        scrollToTop.classList.remove('visible');
    }
});

scrollToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Attractions Section =====
function renderAttractions() {
    const attractionsGrid = document.getElementById('attractionsGrid');
    const favorites = storage.getFavorites();
    
    attractionsGrid.innerHTML = attractionsData.map(attraction => {
        const isFavorite = favorites.some(fav => fav.id === attraction.id);
        return `
            <div class="attraction-card">
                <img src="${attraction.image}" alt="${attraction.name}">
                <div class="attraction-content">
                    <h3>${attraction.name}</h3>
                    <p>${attraction.description}</p>
                    <button class="favorite-btn ${isFavorite ? 'favorited' : ''}" 
                            onclick="toggleFavorite(${attraction.id})">
                        <i class="fas fa-heart"></i> ${isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function toggleFavorite(id) {
    const attraction = attractionsData.find(a => a.id === id);
    let favorites = storage.getFavorites();
    
    const index = favorites.findIndex(fav => fav.id === id);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Removed from favorites!', 'info');
    } else {
        favorites.push(attraction);
        showNotification('Added to favorites!', 'success');
    }
    
    storage.saveFavorites(favorites);
    renderAttractions();
    renderFavorites();
}

// ===== Favorites Section =====
function renderFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const favorites = storage.getFavorites();
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-favorites">
                <i class="fas fa-heart-broken"></i>
                <h3>No favorites yet!</h3>
                <p>Start adding attractions to your favorites list.</p>
            </div>
        `;
    } else {
        favoritesGrid.innerHTML = favorites.map(attraction => `
            <div class="attraction-card">
                <img src="${attraction.image}" alt="${attraction.name}">
                <div class="attraction-content">
                    <h3>${attraction.name}</h3>
                    <p>${attraction.description}</p>
                    <button class="favorite-btn favorited" onclick="toggleFavorite(${attraction.id})">
                        <i class="fas fa-heart"></i> Remove from Favorites
                    </button>
                </div>
            </div>
        `).join('');
    }
}

document.getElementById('clearFavorites').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all favorites?')) {
        storage.saveFavorites([]);
        renderAttractions();
        renderFavorites();
        showNotification('All favorites cleared!', 'info');
    }
});

// ===== Hotels Section =====
function renderHotels(hotels = hotelsData) {
    const hotelsGrid = document.getElementById('hotelsGrid');
    
    if (hotels.length === 0) {
        hotelsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <p style="font-size: 18px; color: var(--text-color);">No hotels found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    hotelsGrid.innerHTML = hotels.map(hotel => `
        <div class="hotel-card">
            <h3>${hotel.name}</h3>
            <div class="hotel-info">
                <div class="hotel-info-item">
                    <i class="fas fa-phone"></i>
                    <span>${hotel.contact}</span>
                </div>
                <div class="hotel-info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${hotel.location}</span>
                </div>
            </div>
            <p class="hotel-price">PKR ${hotel.price.toLocaleString()}/night</p>
        </div>
    `).join('');
}

// Hotel Search & Filter
const hotelSearch = document.getElementById('hotelSearch');
const priceFilter = document.getElementById('priceFilter');

function filterHotels() {
    const searchTerm = hotelSearch.value.toLowerCase();
    const priceCategory = priceFilter.value;
    
    let filtered = hotelsData;
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(hotel => 
            hotel.name.toLowerCase().includes(searchTerm) ||
            hotel.location.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by price
    if (priceCategory !== 'all') {
        filtered = filtered.filter(hotel => hotel.category === priceCategory);
    }
    
    renderHotels(filtered);
}

hotelSearch.addEventListener('input', filterHotels);
priceFilter.addEventListener('change', filterHotels);

// ===== Gallery Section =====
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    galleryGrid.innerHTML = galleryImages.map((image, index) => `
        <div class="gallery-item" onclick="openLightbox(${index})">
            <img src="${image.src}" alt="${image.alt}">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        </div>
    `).join('');
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImg.src = galleryImages[index].src;
    lightboxImg.alt = galleryImages[index].alt;
    lightbox.classList.add('active');
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt;
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt;
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});
prevBtn.addEventListener('click', showPrevImage);
nextBtn.addEventListener('click', showNextImage);

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    }
});

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const message = document.getElementById('userMessage').value;
    
    const newMessage = {
        id: Date.now(),
        name,
        email,
        message,
        date: new Date().toLocaleString()
    };
    
    const messages = storage.getMessages();
    messages.push(newMessage);
    storage.saveMessages(messages);
    
    // Reset form
    contactForm.reset();
    
    // Show success notification
    showNotification('Thank you for contacting Murree Tourist Guider! We will get back to you soon.', 'success');
});

// View Messages
document.getElementById('viewMessages').addEventListener('click', () => {
    displayMessages();
});

// Clear Messages
document.getElementById('clearMessages').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all messages?')) {
        storage.saveMessages([]);
        displayMessages();
        showNotification('All messages cleared!', 'info');
    }
});

function displayMessages() {
    const messagesDisplay = document.getElementById('messagesDisplay');
    const messages = storage.getMessages();
    
    if (messages.length === 0) {
        messagesDisplay.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 20px;">No messages stored yet.</p>';
        return;
    }
    
    messagesDisplay.innerHTML = messages.map(msg => `
        <div class="message-item">
            <h4>${msg.name}</h4>
            <p><strong>Email:</strong> ${msg.email}</p>
            <p><strong>Message:</strong> ${msg.message}</p>
            <p class="message-date">${msg.date}</p>
        </div>
    `).join('');
}

// ===== Notification System =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : type === 'info' ? '#3498db' : '#e74c3c'};
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    renderAttractions();
    renderFavorites();
    renderHotels();
    renderGallery();
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards when they load
setTimeout(() => {
    document.querySelectorAll('.attraction-card, .hotel-card, .gallery-item').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}, 100);
