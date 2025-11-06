# 🏞️ Murree Tourist Guider

A fully responsive and professional tourist guide website for Murree, Pakistan. Built with vanilla HTML, CSS, and JavaScript, featuring localStorage as a backend for data persistence.

## ✨ Features

### 🌐 Main Pages
- **Home Page**: Hero section with beautiful background, navigation, and top destinations showcase
- **Attractions Page**: Browse all attractions with detailed information and favorites functionality
- **Hotels Page**: Search and filter hotels by name and price range
- **Gallery Page**: Responsive photo gallery with lightbox view and keyboard navigation
- **Contact Page**: Contact form with localStorage persistence for messages
- **Favorites Page**: View and manage your favorite attractions

### ⚙️ Backend Functionality (localStorage)
- ✅ Store and retrieve favorite attractions
- ✅ Save contact form submissions
- ✅ Persist theme preference (light/dark mode)
- ✅ View and clear stored data

### 🎨 Design Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Modern color palette (sky blue, white, green)
- ✅ Smooth animations and hover effects
- ✅ Sticky navigation bar
- ✅ Preloader animation
- ✅ Scroll-to-top button
- ✅ Light/Dark mode toggle
- ✅ Google Fonts (Poppins)
- ✅ Font Awesome icons

### 🚀 Interactive Features
- ✅ Add/remove attractions to favorites
- ✅ Search hotels by name or location
- ✅ Filter hotels by price range (Budget, Mid-Range, Luxury)
- ✅ Photo gallery with lightbox
- ✅ Keyboard navigation (Arrow keys for gallery, Escape to close)
- ✅ Success notifications for user actions
- ✅ Smooth scroll navigation
- ✅ Responsive mobile menu
- ✅ Intersection Observer animations

## 📁 Project Structure

```
MurreeTouristGuiderwebsite/
│
├── index.html          # Main HTML file with all sections
├── style.css           # Complete styling with responsive design
├── script.js           # JavaScript with localStorage backend
└── README.md           # This file
```

## 🚀 Getting Started

### Installation

1. Simply open the `index.html` file in your web browser
2. No installation or dependencies required!

```bash
# Open with default browser (Windows)
start index.html

# Or double-click the index.html file
```

### Browser Compatibility
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 💡 How to Use

### Adding Favorites
1. Navigate to the **Attractions** section
2. Click "Add to Favorites" on any attraction
3. View your favorites in the **Favorites** section
4. Remove favorites by clicking the button again

### Searching Hotels
1. Go to the **Hotels** section
2. Use the search bar to find hotels by name or location
3. Filter by price category using the dropdown
4. Results update in real-time

### Viewing Gallery
1. Navigate to the **Gallery** section
2. Click any image to open lightbox view
3. Use arrow buttons or keyboard arrows to navigate
4. Press Escape or click X to close

### Submitting Contact Form
1. Go to the **Contact** section
2. Fill in your name, email, and message
3. Click "Send Message"
4. Your message is saved in localStorage
5. Click "View All Messages" to see stored submissions

### Theme Switching
- Click the moon/sun icon in the navigation bar
- Your preference is saved and persists across sessions

## 🗄️ LocalStorage Structure

### Favorites
```javascript
localStorage.getItem('favorites')
// Array of attraction objects
[
  {
    id: 1,
    name: "Pindi Point",
    description: "...",
    image: "..."
  }
]
```

### Messages
```javascript
localStorage.getItem('messages')
// Array of message objects
[
  {
    id: 1234567890,
    name: "John Doe",
    email: "john@example.com",
    message: "Hello...",
    date: "1/6/2025, 12:00:00 PM"
  }
]
```

### Theme
```javascript
localStorage.getItem('theme')
// "light" or "dark"
```

## 🎨 Color Palette

### Light Mode
- Primary: `#3498db` (Sky Blue)
- Secondary: `#2ecc71` (Green)
- Accent: `#1abc9c` (Turquoise)
- Background: `#ffffff` (White)
- Text: `#333333` (Dark Gray)

### Dark Mode
- Primary: `#5dade2` (Light Blue)
- Secondary: `#58d68d` (Light Green)
- Accent: `#48c9b0` (Light Turquoise)
- Background: `#1a1a1a` (Almost Black)
- Text: `#e0e0e0` (Light Gray)

## 📱 Responsive Breakpoints

- **Desktop**: > 968px
- **Tablet**: 768px - 968px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🔧 Customization

### Adding New Attractions
Edit the `attractionsData` array in `script.js`:
```javascript
const attractionsData = [
  {
    id: 7,
    name: "Your Attraction",
    description: "Description here",
    image: "image-url-here"
  }
];
```

### Adding New Hotels
Edit the `hotelsData` array in `script.js`:
```javascript
const hotelsData = [
  {
    id: 7,
    name: "Hotel Name",
    price: 5000,
    contact: "+92 XXX XXXXXXX",
    location: "Location",
    category: "budget" // or "mid" or "luxury"
  }
];
```

### Adding Gallery Images
Edit the `galleryImages` array in `script.js`:
```javascript
const galleryImages = [
  {
    id: 9,
    src: "image-url",
    alt: "Description"
  }
];
```

## 🌟 Features Showcase

### Preloader
Beautiful animated preloader that appears when the page loads

### Sticky Navigation
Navigation bar sticks to the top when scrolling

### Smooth Scroll
Clicking navigation links smoothly scrolls to sections

### Scroll Animations
Cards fade in and slide up when scrolling into view

### Notifications
Toast notifications for user actions (add/remove favorites, form submission)

### Lightbox Gallery
Full-screen image viewer with navigation controls

## 📝 Notes

- All data is stored locally in the browser
- Clearing browser data will remove stored favorites and messages
- Images are loaded from Unsplash CDN (requires internet connection)
- Font Awesome icons are loaded from CDN
- Google Fonts (Poppins) is loaded from CDN

## 🐛 Troubleshooting

**Images not loading?**
- Check your internet connection
- Images are loaded from external CDN

**LocalStorage not working?**
- Check browser settings
- Ensure cookies/localStorage is enabled
- Private/Incognito mode may limit localStorage

**Styling issues?**
- Clear browser cache
- Try a different browser
- Ensure all files are in the same directory

## 📧 Contact Information

**Address**: Mall Road, Murree, Pakistan  
**Phone**: +92 51 9269271  
**Email**: info@murreetouristguider.com

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: [Font Awesome](https://fontawesome.com)
- Fonts: [Google Fonts](https://fonts.google.com)

---

**Enjoy exploring Murree! 🏔️**
