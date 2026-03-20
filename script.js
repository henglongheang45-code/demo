// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Filter tabs functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const collectionItems = document.querySelectorAll('.collection-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        collectionItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// Scroll reveal animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for fade-in
document.querySelectorAll('.product-card, .collection-item, .approach-text, .approach-images').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Parallax effect for hero images
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroImages = document.querySelectorAll('.hero-image-main, .hero-image-secondary, .hero-image-tertiary');
    
    heroImages.forEach((img, index) => {
        const speed = (index + 1) * 0.1;
        img.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add to cart button click
document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cartBadge = document.querySelector('.cart-badge');
        let count = parseInt(cartBadge.textContent);
        cartBadge.textContent = count + 1;
        
        // Animation feedback
        btn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 150);
    });
});

// Load more button
document.querySelector('.btn-outline').addEventListener('click', function() {
    this.textContent = 'Loading...';
    setTimeout(() => {
        this.textContent = 'No More Items';
        this.disabled = true;
        this.style.opacity = '0.5';
    }, 1000);
});