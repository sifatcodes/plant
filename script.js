
        // Mobile Navigation Toggle
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                
                // Change icon based on menu state
                const icon = navToggle.querySelector('i');
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        }
        
        // Page Navigation
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('.nav-link');
        
        function showPage(pageId) {
            // Hide all pages
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-page') === pageId) {
                    link.classList.add('active');
                }
            });
            
            // Scroll to top
            window.scrollTo(0, 0);
        }
        
        // Add click events to nav links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = link.getAttribute('data-page');
                showPage(pageId);
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
        
        // Add click events to other navigation elements
        const pageLinks = document.querySelectorAll('[data-page]');
        pageLinks.forEach(link => {
            if (!link.classList.contains('nav-link')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pageId = link.getAttribute('data-page');
                    showPage(pageId);
                });
            }
        });
        
        // Testimonial Slider
        const testimonialTrack = document.querySelector('.testimonials-track');
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.dot');
        let currentTestimonial = 0;
        
        function showTestimonial(index) {
            testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
            
            // Update active dot
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
            
            currentTestimonial = index;
        }
        
        // Add click events to dots
        if (dots.length > 0) {
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.getAttribute('data-index'));
                    showTestimonial(index);
                });
            });
        }
        
        // Auto-rotate testimonials
        let testimonialInterval;
        
        function startTestimonialRotation() {
            testimonialInterval = setInterval(() => {
                currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
                showTestimonial(currentTestimonial);
            }, 5000);
        }
        
        // Pause rotation when hovering over testimonials
        const testimonialsSlider = document.querySelector('.testimonials-slider');
        if (testimonialsSlider) {
            testimonialsSlider.addEventListener('mouseenter', () => {
                clearInterval(testimonialInterval);
            });
            
            testimonialsSlider.addEventListener('mouseleave', () => {
                startTestimonialRotation();
            });
        }
        
        // Wishlist functionality
        const wishlistButtons = document.querySelectorAll('.wishlist-btn');
        wishlistButtons.forEach(button => {
            button.addEventListener('click', () => {
                const icon = button.querySelector('i');
                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    button.style.color = '#E91E63';
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    button.style.color = '';
                }
            });
        });
        
        // Product filtering
        const filterButtons = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                const filterValue = button.getAttribute('data-filter');
                
                // Show all products if "all" is selected
                if (filterValue === 'all') {
                    productCards.forEach(card => {
                        card.style.display = 'block';
                    });
                    return;
                }
                
                // Filter products
                productCards.forEach(card => {
                    const categories = card.getAttribute('data-category').split(',');
                    if (categories.includes(filterValue)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
        
        // Form submission
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                if (form.id === 'contactForm') {
                    alert('Thank you for your message! We will get back to you soon.');
                    form.reset();
                } else {
                    alert('Thank you for subscribing to our newsletter!');
                    form.reset();
                }
            });
        });
        
        // Initialize functions when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            // Initialize testimonial slider if it exists
            if (testimonialCards.length > 0) {
                showTestimonial(0);
                startTestimonialRotation();
            }
            
            // Sticky header on scroll
            window.addEventListener('scroll', () => {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                } else {
                    header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                    header.style.background = '#fff';
                }
            });
        });
  