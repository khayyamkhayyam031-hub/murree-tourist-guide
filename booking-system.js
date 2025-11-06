// ===== Hotel Data with Complete Information =====
const hotelsDataExtended = [
    {
        id: 1,
        name: "Pearl Continental Hotel",
        price: 15000,
        contact: "+92 51 111 505 505",
        location: "Mall Road, Murree",
        category: "luxury",
        coordinates: { lat: 33.9070, lng: 73.3903 },
        address: "Mall Road, Near Pindi Point, Murree 47150",
        email: "murree@pchotels.com",
        website: "www.pchotels.com"
    },
    {
        id: 2,
        name: "Murree Serena Hotel",
        price: 12000,
        contact: "+92 51 111 133 133",
        location: "The Mall, Murree",
        category: "luxury",
        coordinates: { lat: 33.9084, lng: 73.3925 },
        address: "The Mall, Kashmir Point, Murree",
        email: "murree@serenahotels.com",
        website: "www.serenahotels.com"
    },
    {
        id: 3,
        name: "Cecil Hotel",
        price: 8000,
        contact: "+92 51 9269200",
        location: "Mall Road, Murree",
        category: "mid",
        coordinates: { lat: 33.9064, lng: 73.3890 },
        address: "Mall Road, Main Bazar, Murree",
        email: "info@cecilhotel.com",
        website: "www.cecilhotelmurree.com"
    },
    {
        id: 4,
        name: "Shangrila Resort",
        price: 7000,
        contact: "+92 51 9269300",
        location: "Lower Topa, Murree",
        category: "mid",
        coordinates: { lat: 33.8965, lng: 73.4012 },
        address: "Lower Topa Road, Near Patriata, Murree",
        email: "info@shangrilamurree.com",
        website: "www.shangrilamurree.com"
    },
    {
        id: 5,
        name: "Hotel Grand Heights",
        price: 4500,
        contact: "+92 51 9269100",
        location: "Jhika Gali Road, Murree",
        category: "budget",
        coordinates: { lat: 33.9156, lng: 73.3784 },
        address: "Jhika Gali Road, Murree Hills",
        email: "booking@grandheights.com",
        website: "www.grandheightsmurree.com"
    },
    {
        id: 6,
        name: "Green View Hotel",
        price: 3500,
        contact: "+92 51 9269400",
        location: "Cart Road, Murree",
        category: "budget",
        coordinates: { lat: 33.9045, lng: 73.3912 },
        address: "Cart Road, Near GPO, Murree",
        email: "info@greenviewmurree.com",
        website: "www.greenviewhotel.com"
    }
];

// ===== Storage Functions for Bookings =====
const bookingStorage = {
    getBookings: () => {
        return JSON.parse(localStorage.getItem('bookings')) || [];
    },
    saveBooking: (booking) => {
        const bookings = bookingStorage.getBookings();
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));
    },
    deleteBooking: (bookingId) => {
        let bookings = bookingStorage.getBookings();
        bookings = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem('bookings', JSON.stringify(bookings));
    },
    clearAllBookings: () => {
        localStorage.setItem('bookings', JSON.stringify([]));
    }
};

// ===== Global Variables =====
let currentHotelForBooking = null;
let selectedHotelForMap = null;

// ===== Enhanced Hotels Rendering with Booking Buttons =====
function renderHotelsWithBooking(hotels = hotelsDataExtended) {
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
                <div class="hotel-info-item">
                    <i class="fas fa-envelope"></i>
                    <span>${hotel.email}</span>
                </div>
            </div>
            <p class="hotel-price">PKR ${hotel.price.toLocaleString()}/night</p>
            <button class="btn btn-primary btn-book" onclick="openBookingModal(${hotel.id})">
                <i class="fas fa-calendar-check"></i> Book Now
            </button>
            <button class="btn btn-map" onclick="showHotelOnMap(${hotel.id})">
                <i class="fas fa-map-marked-alt"></i> View on Map
            </button>
        </div>
    `).join('');
}

// ===== Enhanced Hotel Search & Filter =====
function filterHotelsWithBooking() {
    const searchTerm = document.getElementById('hotelSearch').value.toLowerCase();
    const priceCategory = document.getElementById('priceFilter').value;
    
    let filtered = hotelsDataExtended;
    
    if (searchTerm) {
        filtered = filtered.filter(hotel => 
            hotel.name.toLowerCase().includes(searchTerm) ||
            hotel.location.toLowerCase().includes(searchTerm)
        );
    }
    
    if (priceCategory !== 'all') {
        filtered = filtered.filter(hotel => hotel.category === priceCategory);
    }
    
    renderHotelsWithBooking(filtered);
}

// ===== Booking Modal Functions =====
function openBookingModal(hotelId) {
    currentHotelForBooking = hotelsDataExtended.find(h => h.id === hotelId);
    const modal = document.getElementById('bookingModal');
    const modalHotelDetails = document.getElementById('modalHotelDetails');
    
    // Set minimum check-in date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkIn').setAttribute('min', today);
    document.getElementById('checkOut').setAttribute('min', today);
    
    // Display hotel details
    modalHotelDetails.innerHTML = `
        <h3>${currentHotelForBooking.name}</h3>
        <p><i class="fas fa-map-marker-alt"></i> ${currentHotelForBooking.location}</p>
        <p><i class="fas fa-phone"></i> ${currentHotelForBooking.contact}</p>
        <p style="font-size: 20px; color: var(--secondary-color); font-weight: 700;">
            Base Price: PKR ${currentHotelForBooking.price.toLocaleString()}/night
        </p>
    `;
    
    // Reset form
    document.getElementById('bookingForm').reset();
    updateBookingPrice();
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentHotelForBooking = null;
}

// ===== Price Calculation =====
function updateBookingPrice() {
    if (!currentHotelForBooking) return;
    
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const roomType = document.getElementById('roomType');
    const selectedOption = roomType.options[roomType.selectedIndex];
    const roomCharge = parseInt(selectedOption.getAttribute('data-price') || 0);
    
    let nights = 0;
    let basePrice = currentHotelForBooking.price;
    
    if (checkIn && checkOut) {
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const timeDiff = checkOutDate - checkInDate;
        nights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
        
        if (nights < 0) nights = 0;
    }
    
    const totalRoomCharge = roomCharge * nights;
    const totalPrice = (basePrice * nights) + totalRoomCharge;
    
    document.getElementById('basePrice').textContent = `PKR ${basePrice.toLocaleString()}`;
    document.getElementById('nights').textContent = nights;
    document.getElementById('roomCharges').textContent = `PKR ${totalRoomCharge.toLocaleString()}`;
    document.getElementById('totalPrice').textContent = `PKR ${totalPrice.toLocaleString()}`;
}

// ===== Booking Form Submission =====
document.addEventListener('DOMContentLoaded', () => {
    // Update hotels rendering
    if (document.getElementById('hotelsGrid')) {
        renderHotelsWithBooking();
        
        // Update search and filter
        document.getElementById('hotelSearch').addEventListener('input', filterHotelsWithBooking);
        document.getElementById('priceFilter').addEventListener('change', filterHotelsWithBooking);
    }
    
    // Booking modal close buttons
    const modalClose = document.getElementById('modalClose');
    const cancelBooking = document.getElementById('cancelBooking');
    
    if (modalClose) modalClose.addEventListener('click', closeBookingModal);
    if (cancelBooking) cancelBooking.addEventListener('click', closeBookingModal);
    
    // Click outside modal to close
    const bookingModal = document.getElementById('bookingModal');
    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeBookingModal();
            }
        });
    }
    
    // Form field listeners for price update
    ['checkIn', 'checkOut', 'roomType'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', updateBookingPrice);
        }
    });
    
    // Check-in/Check-out validation
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    if (checkInInput && checkOutInput) {
        checkInInput.addEventListener('change', () => {
            checkOutInput.setAttribute('min', checkInInput.value);
            if (checkOutInput.value && checkOutInput.value < checkInInput.value) {
                checkOutInput.value = checkInInput.value;
            }
            updateBookingPrice();
        });
    }
    
    // Booking form submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            processBooking();
        });
    }
    
    // Bookings dashboard
    if (document.getElementById('viewBookings')) {
        document.getElementById('viewBookings').addEventListener('click', renderBookings);
    }
    if (document.getElementById('clearBookings')) {
        document.getElementById('clearBookings').addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all bookings?')) {
                bookingStorage.clearAllBookings();
                renderBookings();
                showNotification('All bookings cleared!', 'info');
            }
        });
    }
    
    // Initialize bookings
    renderBookings();
});

function processBooking() {
    const payment = document.querySelector('input[name="payment"]:checked');
    
    if (!payment) {
        showNotification('Please select a payment method!', 'error');
        return;
    }
    
    // Simulate API call
    showNotification('Processing your booking...', 'info');
    
    setTimeout(() => {
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const roomType = document.getElementById('roomType');
        const selectedOption = roomType.options[roomType.selectedIndex];
        const roomTypeText = selectedOption.text;
        const roomCharge = parseInt(selectedOption.getAttribute('data-price') || 0);
        
        // Calculate total
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
        const basePrice = currentHotelForBooking.price;
        const totalPrice = (basePrice * nights) + (roomCharge * nights);
        
        const booking = {
            id: Date.now(),
            hotelId: currentHotelForBooking.id,
            hotelName: currentHotelForBooking.name,
            hotelContact: currentHotelForBooking.contact,
            hotelLocation: currentHotelForBooking.location,
            checkIn: checkIn,
            checkOut: checkOut,
            nights: nights,
            roomType: roomTypeText,
            guests: document.getElementById('guests').value,
            guestName: document.getElementById('guestName').value,
            guestEmail: document.getElementById('guestEmail').value,
            guestPhone: document.getElementById('guestPhone').value,
            guestType: document.getElementById('guestType').value,
            specialRequests: document.getElementById('specialRequests').value,
            payment: payment.value,
            totalPrice: totalPrice,
            bookingDate: new Date().toLocaleString(),
            status: 'confirmed'
        };
        
        bookingStorage.saveBooking(booking);
        
        closeBookingModal();
        showNotification(`Booking confirmed! Booking ID: ${booking.id}. Check your email for details.`, 'success');
        renderBookings();
        
        // Scroll to bookings section
        setTimeout(() => {
            document.getElementById('bookings').scrollIntoView({ behavior: 'smooth' });
        }, 500);
    }, 2000);
}

// ===== Render Bookings Dashboard =====
function renderBookings() {
    const bookingsGrid = document.getElementById('bookingsGrid');
    const bookings = bookingStorage.getBookings();
    
    if (bookings.length === 0) {
        bookingsGrid.innerHTML = `
            <div class="empty-bookings">
                <i class="fas fa-calendar-times"></i>
                <h3>No Bookings Yet!</h3>
                <p>Book your stay at one of our hotels to see your bookings here.</p>
            </div>
        `;
        return;
    }
    
    bookingsGrid.innerHTML = bookings.reverse().map(booking => `
        <div class="booking-card">
            <div class="booking-header">
                <div>
                    <h3 style="color: var(--primary-color); margin-bottom: 5px;">${booking.hotelName}</h3>
                    <p style="font-size: 14px; color: var(--text-color);">Booking ID: #${booking.id}</p>
                </div>
                <span class="booking-status ${booking.status}">${booking.status.toUpperCase()}</span>
            </div>
            <div class="booking-details">
                <div class="booking-detail-item">
                    <span><i class="fas fa-user"></i> Guest:</span>
                    <strong>${booking.guestName}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-calendar"></i> Check-in:</span>
                    <strong>${booking.checkIn}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-calendar"></i> Check-out:</span>
                    <strong>${booking.checkOut}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-moon"></i> Nights:</span>
                    <strong>${booking.nights}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-bed"></i> Room:</span>
                    <strong>${booking.roomType}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-users"></i> Guests:</span>
                    <strong>${booking.guests}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-user-tag"></i> Type:</span>
                    <strong>${booking.guestType}</strong>
                </div>
                <div class="booking-detail-item">
                    <span><i class="fas fa-credit-card"></i> Payment:</span>
                    <strong>${booking.payment.toUpperCase()}</strong>
                </div>
                <div class="booking-detail-item" style="font-size: 16px; margin-top: 10px;">
                    <span>Total Amount:</span>
                    <strong style="color: var(--secondary-color);">PKR ${booking.totalPrice.toLocaleString()}</strong>
                </div>
            </div>
            <div class="booking-actions">
                <button class="btn btn-secondary" onclick="viewBookingDetails(${booking.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-primary" onclick="showHotelOnMap(${booking.hotelId})">
                    <i class="fas fa-map"></i> Map
                </button>
                <button class="btn btn-danger" onclick="cancelBooking(${booking.id})">
                    <i class="fas fa-times"></i> Cancel
                </button>
            </div>
        </div>
    `).join('');
}

function viewBookingDetails(bookingId) {
    const bookings = bookingStorage.getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    
    if (!booking) return;
    
    let details = `
        BOOKING CONFIRMATION
        ==================
        Booking ID: #${booking.id}
        Hotel: ${booking.hotelName}
        Location: ${booking.hotelLocation}
        Contact: ${booking.hotelContact}
        
        GUEST INFORMATION
        ==================
        Name: ${booking.guestName}
        Email: ${booking.guestEmail}
        Phone: ${booking.guestPhone}
        Type: ${booking.guestType}
        
        BOOKING DETAILS
        ==================
        Check-in: ${booking.checkIn}
        Check-out: ${booking.checkOut}
        Nights: ${booking.nights}
        Room Type: ${booking.roomType}
        Guests: ${booking.guests}
        
        ${booking.specialRequests ? `Special Requests: ${booking.specialRequests}\n` : ''}
        PAYMENT
        ==================
        Method: ${booking.payment.toUpperCase()}
        Total Amount: PKR ${booking.totalPrice.toLocaleString()}
        Status: ${booking.status.toUpperCase()}
        Booked on: ${booking.bookingDate}
    `;
    
    alert(details);
}

function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        bookingStorage.deleteBooking(bookingId);
        renderBookings();
        showNotification('Booking cancelled successfully!', 'info');
    }
}

// ===== Google Maps Integration =====
function showHotelOnMap(hotelId) {
    selectedHotelForMap = hotelsDataExtended.find(h => h.id === hotelId);
    if (!selectedHotelForMap) return;
    
    const mapModal = document.getElementById('mapModal');
    const hotelMap = document.getElementById('hotelMap');
    const mapInfo = document.getElementById('mapInfo');
    
    // Display hotel info
    mapInfo.innerHTML = `
        <h3>${selectedHotelForMap.name}</h3>
        <p><i class="fas fa-map-marker-alt"></i> ${selectedHotelForMap.address}</p>
        <p><i class="fas fa-phone"></i> ${selectedHotelForMap.contact}</p>
        <p><i class="fas fa-envelope"></i> ${selectedHotelForMap.email}</p>
        <p><i class="fas fa-globe"></i> <a href="https://${selectedHotelForMap.website}" target="_blank">${selectedHotelForMap.website}</a></p>
        <p><strong>Directions:</strong> <a href="https://www.google.com/maps/dir/?api=1&destination=${selectedHotelForMap.coordinates.lat},${selectedHotelForMap.coordinates.lng}" target="_blank">Get Directions</a></p>
    `;
    
    // Create iframe for embedded map
    hotelMap.innerHTML = `
        <iframe
            width="100%"
            height="100%"
            frameborder="0"
            style="border:0; border-radius: 10px;"
            src="https://www.google.com/maps?q=${selectedHotelForMap.coordinates.lat},${selectedHotelForMap.coordinates.lng}&output=embed&z=15"
            allowfullscreen>
        </iframe>
    `;
    
    mapModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMapModal() {
    const mapModal = document.getElementById('mapModal');
    mapModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    selectedHotelForMap = null;
}

// Map modal close
document.addEventListener('DOMContentLoaded', () => {
    const mapModalClose = document.getElementById('mapModalClose');
    const mapModal = document.getElementById('mapModal');
    
    if (mapModalClose) {
        mapModalClose.addEventListener('click', closeMapModal);
    }
    
    if (mapModal) {
        mapModal.addEventListener('click', (e) => {
            if (e.target === mapModal) {
                closeMapModal();
            }
        });
    }
});

// Enhanced Contact Form with Phone and Subject
if (document.getElementById('contactForm')) {
    const originalContactForm = document.getElementById('contactForm');
    originalContactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate API call
        showNotification('Sending your message...', 'info');
        
        setTimeout(() => {
            const name = document.getElementById('userName').value;
            const email = document.getElementById('userEmail').value;
            const phone = document.getElementById('userPhone').value;
            const subject = document.getElementById('userSubject').value;
            const message = document.getElementById('userMessage').value;
            
            const newMessage = {
                id: Date.now(),
                name,
                email,
                phone,
                subject,
                message,
                date: new Date().toLocaleString(),
                status: 'received'
            };
            
            // Get messages from localStorage
            const messages = JSON.parse(localStorage.getItem('messages')) || [];
            messages.push(newMessage);
            localStorage.setItem('messages', JSON.stringify(messages));
            
            // Reset form
            originalContactForm.reset();
            
            // Show success
            showNotification('✓ Thank you! Your message has been sent successfully. We will respond within 24 hours.', 'success');
        }, 1500);
    }, true);
}

// Show notification function (if not already defined)
if (typeof showNotification === 'undefined') {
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
            font-weight: 500;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}
