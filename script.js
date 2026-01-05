// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Website loaded, initializing all features...');
    
    // Test if JavaScript is working
    console.log('✅ JavaScript is working!');

    // ===== EMAIL SIGNUP HANDLERS =====
    // Hero Email Signup Handler
    const heroEmailForm = document.getElementById('heroEmailForm');
    if (heroEmailForm) {
        heroEmailForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Track email signup event
            if (typeof trackEvent === 'function') {
                trackEvent('email_signup', {
                    'source': 'hero_section',
                    'email': email
                });
            }
            
            // Mailchimp integration (replace with your Mailchimp list ID)
            subscribeToMailchimp(email, 'hero_section');
            
            // Show success message
            const btn = this.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = '✓ Subscribed!';
            btn.style.background = '#10b981';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                this.reset();
            }, 3000);
        });
    }

    // Newsletter Form Handler
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Track newsletter signup
            if (typeof trackEvent === 'function') {
                trackEvent('newsletter_signup', {
                    'source': 'popup',
                    'email': email
                });
            }
            
            subscribeToMailchimp(email, 'newsletter_popup');
            
            const btn = this.querySelector('button');
            btn.textContent = '✓ Subscribed!';
            btn.style.background = '#10b981';
            setTimeout(() => {
                btn.textContent = 'Subscribe Free';
                btn.style.background = '';
                this.reset();
                document.getElementById('newsletterPopup').classList.remove('show');
            }, 3000);
        });
    }

    // Footer Newsletter Handler
    const footerNewsletter = document.getElementById('footerNewsletter');
    if (footerNewsletter) {
        footerNewsletter.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (typeof trackEvent === 'function') {
                trackEvent('newsletter_signup', {
                    'source': 'footer',
                    'email': email
                });
            }
            
            subscribeToMailchimp(email, 'footer');
            const btn = this.querySelector('button');
            btn.innerHTML = '✓';
            btn.style.background = '#10b981';
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
                btn.style.background = '';
                this.reset();
            }, 3000);
        });
    }

    // ===== TOOL BUTTON HANDLERS =====
    console.log('🔧 Attaching tool button listeners...');
    const toolButtons = document.querySelectorAll('.tool-btn');
    console.log(`Found ${toolButtons.length} tool buttons`);
    
    toolButtons.forEach((btn, index) => {
        console.log(`Attaching listener to tool button ${index + 1}: ${btn.dataset.tool}`);
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const toolName = this.dataset.tool;
            const toolModalId = toolName + 'Tool';
            console.log(`✅ Tool button clicked: ${toolName} -> Opening modal: ${toolModalId}`);
            
            // Open the tool modal
            openTool(toolModalId);
            
            // Track event
            if (typeof trackEvent === 'function') {
                trackEvent('tool_opened', { 'tool_name': toolName });
            }
        });
    });
    console.log('✅ All tool buttons initialized');

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Here you would typically send this to a server
        // For now, we'll just show a success message
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        let successMsg = document.querySelector('.success-message');
        if (!successMsg) {
            successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = 'Thank you! Your message has been sent successfully.';
            contactForm.appendChild(successMsg);
        }
        
        successMsg.classList.add('show');
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 5000);
        
        // In a real application, you would send this data to your backend:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ name, email, message })
        // })
    });
}

// Service/Resource Card Click Handlers
const serviceButtons = document.querySelectorAll('.service-card .btn');
console.log(`Found ${serviceButtons.length} resource buttons`);
if (serviceButtons.length > 0) {
    serviceButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log(`Resource button ${index + 1} clicked!`);
            const serviceCard = this.closest('.service-card');
            if (serviceCard) {
                const resourceName = serviceCard.querySelector('h3');
                const name = resourceName ? resourceName.textContent : 'Resource';
                const buttonText = this.textContent.trim();
                
                // Show message for free resource
                alert(`You clicked on "${name}". This is a free resource! In production, this would open the ${buttonText.toLowerCase()} page.`);
            }
        });
        console.log(`✅ Resource button ${index + 1} handler attached`);
    });
}

// Why Free Card Click Handlers (if needed)
const whyFreeCards = document.querySelectorAll('.why-free-card');
if (whyFreeCards.length > 0) {
    whyFreeCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Cards are informational, no action needed
            console.log('Why Free card clicked');
        });
    });
}

// Affiliate Link tracking handled below globally

// Scroll Animation for Stats
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber && !statNumber.classList.contains('animated')) {
                animateNumber(statNumber);
                statNumber.classList.add('animated');
            }
        }
    });
}, observerOptions);

// Observe all stat items
const statItems = document.querySelectorAll('.stat-item');
statItems.forEach(item => observer.observe(item));

// Number Animation Function
function animateNumber(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = element.textContent.replace(/\d+/, target);
            clearInterval(timer);
        } else {
            const displayValue = Math.floor(current);
            element.textContent = element.textContent.replace(/\d+/, displayValue);
        }
    }, 16);
}

// Ad Banner Placeholder - Replace with actual ad code
// Example: Google AdSense
function loadAdSense() {
    // Replace this with your actual Google AdSense code
    // Example:
    // const adScript = document.createElement('script');
    // adScript.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX';
    // adScript.async = true;
    // document.head.appendChild(adScript);
    
    console.log('Ad space ready for AdSense integration');
}

// Initialize ad loading when page loads
window.addEventListener('load', loadAdSense);

// Add scroll-to-top functionality
let scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--primary-color);
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    display: none;
    z-index: 1000;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    transition: all 0.3s;
`;
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
});

// Add CSS for scroll top button via JavaScript
const style = document.createElement('style');
style.textContent = `
    .scroll-top-btn:hover {
        background: var(--primary-dark) !important;
        transform: scale(1.1) !important;
    }
`;
document.head.appendChild(style);

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

if (themeToggle) {
    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

// Live Visitor Counter
function updateVisitorCount() {
    const countEl = document.getElementById('visitorCount');
    if (countEl) {
        // Simulate live visitor count
        const baseCount = 1234;
        const variation = Math.floor(Math.random() * 50) - 25;
        const newCount = baseCount + variation;
        countEl.textContent = newCount.toLocaleString();
    }
}
setInterval(updateVisitorCount, 5000);

// Search Functionality
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

const searchItems = [
    { title: 'Web Design Services', link: '#services', category: 'Service' },
    { title: 'SEO Optimization', link: '#services', category: 'Service' },
    { title: 'ROI Calculator', link: '#tools', category: 'Tool' },
    { title: 'Premium Plans', link: '#premium', category: 'Pricing' },
    { title: 'Blog Articles', link: '#blog', category: 'Content' },
    { title: 'Contact Us', link: '#contact', category: 'Support' }
];

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length === 0) {
        searchResults.classList.remove('show');
        return;
    }
    
    const filtered = searchItems.filter(item => 
        item.title.toLowerCase().includes(query)
    );
    
    if (filtered.length > 0) {
        searchResults.innerHTML = filtered.map(item => `
            <a href="${item.link}" class="search-result-item">
                <div>
                    <strong>${item.title}</strong>
                    <small>${item.category}</small>
                </div>
                <i class="fas fa-chevron-right"></i>
            </a>
        `).join('');
        searchResults.classList.add('show');
    } else {
        searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
        searchResults.classList.add('show');
    }
});

// Close search on outside click
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('show');
    }
});

// Testimonials Carousel
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.dot');
const testimonialPrev = document.querySelector('.testimonial-prev');
const testimonialNext = document.querySelector('.testimonial-next');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

if (testimonialNext) testimonialNext.addEventListener('click', nextTestimonial);
if (testimonialPrev) testimonialPrev.addEventListener('click', prevTestimonial);

testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Auto-rotate testimonials
setInterval(nextTestimonial, 5000);

// Newsletter Popup
const newsletterPopup = document.getElementById('newsletterPopup');
const closePopup = document.getElementById('closePopup');

// Show popup after 3 seconds
if (newsletterPopup) {
    setTimeout(() => {
        if (!localStorage.getItem('newsletterShown')) {
            newsletterPopup.classList.add('show');
        }
    }, 3000);
}

if (closePopup && newsletterPopup) {
    closePopup.addEventListener('click', () => {
        newsletterPopup.classList.remove('show');
        localStorage.setItem('newsletterShown', 'true');
    });
}

// Newsletter form submission is handled earlier

// Footer newsletter submission handled earlier

// Live Chat Widget
const chatButton = document.getElementById('chatButton');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatSend = document.getElementById('chatSend');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

if (chatButton) {
    chatButton.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
    });
}

if (chatClose) {
    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });
}

if (chatSend && chatInput) {
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function sendMessage() {
    const message = chatInput.value.trim();
    if (message) {
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "Thanks for your message! How can I help you today?",
                "I'm here to assist you. What would you like to know?",
                "Great question! Let me help you with that.",
                "I understand. Can you provide more details?"
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addChatMessage(randomResponse, 'bot');
        }, 1000);
    }
}

function addChatMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Intersection Observer for animations
const animationObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, animationObserverOptions);

// Observe all cards for animation
document.querySelectorAll('.service-card, .tool-card, .blog-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    animationObserver.observe(card);
});

// Blog card click tracking
const blogCards = document.querySelectorAll('.blog-card');
if (blogCards.length > 0) {
    blogCards.forEach(card => {
        card.addEventListener('click', function(e) {
            const titleEl = this.querySelector('h3');
            if (titleEl) {
                const title = titleEl.textContent;
                console.log('Blog article clicked:', title);
                // Track for analytics
            }
        });
    });
}

// Social share functionality
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.querySelector('i').className.includes('facebook') ? 'Facebook' :
                        this.querySelector('i').className.includes('twitter') ? 'Twitter' :
                        this.querySelector('i').className.includes('linkedin') ? 'LinkedIn' :
                        this.querySelector('i').className.includes('instagram') ? 'Instagram' : 'YouTube';
        console.log(`Share to ${platform}`);
        // In production, implement actual sharing
    });
});

// Enhanced scroll animations
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Performance optimization - lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== MONETIZATION & CONVERSION TRACKING =====

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (typeof trackEvent === 'function') {
            trackEvent('modal_opened', { 'modal_id': modalId });
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal(this.id);
        }
    });
});

// Mailchimp Integration Function
function subscribeToMailchimp(email, source = 'direct') {
    // IMPORTANT: Replace these values with your actual Mailchimp credentials
    // Get from: https://mailchimp.com/help/about-api-keys/
    const MAILCHIMP_API_KEY = 'YOUR_MAILCHIMP_API_KEY';
    const MAILCHIMP_LIST_ID = 'YOUR_LIST_ID';
    const MAILCHIMP_SERVER = 'us1'; // e.g., us1, us2, etc. from your API key
    
    console.log(`Email signup attempt: ${email} from ${source}`);
    
    // For production: Use Zapier/Make.com webhook or your backend API
    // This avoids CORS issues with Mailchimp API
    // Example webhook URL: https://hooks.zapier.com/hooks/catch/YOUR_HOOK_ID/YOUR_SECRET/
    
    const subscriber = {
        email_address: email,
        status: 'pending',
        merge_fields: { 'SOURCE': source.toUpperCase() }
    };
    
    console.log('Subscriber info:', subscriber);
    
    // Track event
    if (typeof trackEvent === 'function') {
        trackEvent('email_subscription', {
            'source': source,
            'status': 'attempted'
        });
    }
}

// ===== AFFILIATE LINK TRACKING =====
document.querySelectorAll('.affiliate-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const affiliateText = this.textContent;
        if (typeof trackEvent === 'function') {
            trackEvent('affiliate_click', {
                'link_text': affiliateText,
                'url': this.href
            });
        }
        console.log('Affiliate click:', affiliateText);
    });
});

    console.log('✅ All features initialized successfully!');
    console.log('💡 If something is not working, check the browser console for errors.');

}); // End of DOMContentLoaded

// ===== AD IMPRESSION TRACKING =====
const adObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const adId = entry.target.id;
            if (typeof trackEvent === 'function') {
                trackEvent('ad_impression', { 'ad_id': adId });
            }
            console.log(`Ad viewed: ${adId}`);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[id*="Ad"], [id*="ad"]').forEach(ad => {
    adObserver.observe(ad);
});

// ===== SERVICE CARD TRACKING =====
document.querySelectorAll('.service-card .btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const serviceName = this.closest('.service-card').querySelector('h3').textContent;
        if (typeof trackEvent === 'function') {
            trackEvent('service_clicked', { 'service_name': serviceName });
        }
    });
});

// ===== NEWSLETTER POPUP =====
const newsletterPopup = document.getElementById('newsletterPopup');
const closePopup = document.getElementById('closePopup');

if (newsletterPopup && closePopup) {
    setTimeout(() => {
        if (!sessionStorage.getItem('popupShown')) {
            newsletterPopup.classList.add('show');
            if (typeof trackEvent === 'function') {
                trackEvent('popup_displayed', { 'type': 'newsletter' });
            }
            sessionStorage.setItem('popupShown', 'true');
        }
    }, 30000);
    
    closePopup.addEventListener('click', () => {
        newsletterPopup.classList.remove('show');
        if (typeof trackEvent === 'function') {
            trackEvent('popup_closed', { 'type': 'newsletter' });
        }
    });
}

console.log('✅ Monetization tracking initialized');
console.log('📊 Tracking enabled for: emails, affiliates, tools, scrolls, ads, services');

// Add search result item styles
const searchStyle = document.createElement('style');
searchStyle.textContent = `
    .search-result-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
        text-decoration: none;
        color: var(--text-dark);
        transition: background 0.3s;
    }
    .search-result-item:hover {
        background: var(--bg-light);
    }
    .search-result-item strong {
        display: block;
        margin-bottom: 0.25rem;
    }
    .search-result-item small {
        color: var(--text-light);
        font-size: 0.75rem;
    }
    .search-result-item i {
        color: var(--text-light);
    }
`;
document.head.appendChild(searchStyle);

    console.log('✅ All features initialized successfully!');
    console.log('💡 If something is not working, check the browser console for errors.');

// ===== GLOBAL TOOL FUNCTIONS (Outside DOMContentLoaded for onclick handlers) =====

function openTool(toolId) {
    console.log(`Opening tool: ${toolId}`);
    const tool = document.getElementById(toolId);
    if (tool) {
        tool.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        console.log(`✅ Tool opened: ${toolId}`);
    } else {
        console.error(`❌ Tool not found: ${toolId}`);
    }
}

function closeTool(toolId) {
    console.log(`Closing tool: ${toolId}`);
    const tool = document.getElementById(toolId);
    if (tool) {
        tool.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// ===== CALCULATOR FUNCTIONS (Global) =====

function calculateROI() {
    const investment = parseFloat(document.getElementById('roiInvestment').value);
    const returnAmount = parseFloat(document.getElementById('roiReturn').value);
    
    if (!investment || investment <= 0) {
        alert('Please enter a valid investment amount');
        return;
    }
    
    if (!returnAmount || returnAmount < 0) {
        alert('Please enter a valid return amount');
        return;
    }
    
    const roi = ((returnAmount - investment) / investment) * 100;
    const profit = returnAmount - investment;
    
    document.getElementById('roiPercentage').textContent = roi.toFixed(2) + '%';
    document.getElementById('roiProfit').textContent = profit.toFixed(2);
    document.getElementById('roiResult').classList.remove('hidden');
    
    if (typeof trackEvent === 'function') {
        trackEvent('calculator_used', { 'calculator': 'roi', 'result': roi.toFixed(2) });
    }
    console.log(`✅ ROI Calculated: ${roi.toFixed(2)}%`);
}

function checkSEO() {
    const url = document.getElementById('seoUrl').value;
    const title = document.getElementById('seoTitle').value;
    const description = document.getElementById('seoDescription').value;
    
    if (!url) {
        alert('Please enter a website URL');
        return;
    }
    
    let score = 0;
    const recommendations = [];
    
    if (title && title.length >= 30 && title.length <= 60) {
        score += 40;
    } else if (title) {
        recommendations.push('Title should be 30-60 characters');
    } else {
        recommendations.push('Add a page title');
    }
    
    if (description && description.length >= 120 && description.length <= 160) {
        score += 30;
    } else if (description) {
        recommendations.push('Meta description should be 120-160 characters');
    } else {
        recommendations.push('Add a meta description');
    }
    
    if (url.includes('/')) {
        score += 15;
    }
    
    recommendations.push('Ensure fast page loading speed');
    recommendations.push('Build quality backlinks');
    recommendations.push('Optimize images');
    
    document.getElementById('seoScore').textContent = score;
    const recList = document.getElementById('seoRecommendations');
    recList.innerHTML = recommendations.map(rec => `<li>${rec}</li>`).join('');
    document.getElementById('seoResult').classList.remove('hidden');
    
    if (typeof trackEvent === 'function') {
        trackEvent('calculator_used', { 'calculator': 'seo', 'result': score });
    }
    console.log(`✅ SEO Score: ${score}`);
}

function generateKeywords() {
    const mainKeyword = document.getElementById('mainKeyword').value.trim();
    
    if (!mainKeyword) {
        alert('Please enter a main keyword');
        return;
    }
    
    const variations = [
        `${mainKeyword}`,
        `${mainKeyword} for beginners`,
        `${mainKeyword} tips`,
        `${mainKeyword} guide`,
        `${mainKeyword} 2024`,
        `best ${mainKeyword}`,
        `${mainKeyword} tools`,
        `${mainKeyword} strategies`,
        `${mainKeyword} tutorial`,
        `${mainKeyword} hacks`
    ];
    
    const keywordList = document.getElementById('keywordList');
    keywordList.innerHTML = variations.map(kw => `<li>${kw}</li>`).join('');
    document.getElementById('keywordResult').classList.remove('hidden');
    
    if (typeof trackEvent === 'function') {
        trackEvent('calculator_used', { 'calculator': 'keyword', 'keyword': mainKeyword });
    }
    console.log(`✅ Keywords generated for: ${mainKeyword}`);
}

function shortenUrl() {
    const longUrl = document.getElementById('longUrl').value.trim();
    const alias = document.getElementById('urlAlias').value.trim();
    
    if (!longUrl) {
        alert('Please enter a URL to shorten');
        return;
    }
    
    const baseShort = 'short.link/';
    const shortUrl = alias ? baseShort + alias : baseShort + Math.random().toString(36).substr(2, 6);
    
    document.getElementById('shortUrlOutput').value = shortUrl;
    document.getElementById('urlResult').classList.remove('hidden');
    
    if (typeof trackEvent === 'function') {
        trackEvent('calculator_used', { 'calculator': 'url_shortener', 'had_alias': !!alias });
    }
    console.log(`✅ URL Shortened: ${shortUrl}`);
}

function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    element.select();
    document.execCommand('copy');
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✓ Copied!';
    btn.style.background = '#10b981';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 2000);
}

console.log('✅ All global functions loaded and ready');
