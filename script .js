
// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMobileMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

// Close mobile menu when clicking links
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Notice Board Data
const notices = {
    all: [
        { type: 'academic', title: 'Semester Exams Schedule Released', date: '2024-03-10', content: 'Final semester examinations will begin from April 15, 2024.' },
        { type: 'events', title: 'Annual Cultural Fest - Utsav 2024', date: '2024-03-09', content: '3-day cultural festival from March 15-17, 2024.' },
        { type: 'exams', title: 'Mid-term Results Published', date: '2024-03-08', content: 'Mid-term semester results are now available on student portal.' },
        { type: 'academic', title: 'New Course Introduction - Data Science', date: '2024-03-07', content: 'B.Sc Data Science program starting from academic year 2024-25.' },
        { type: 'events', title: 'Guest Lecture on AI Ethics', date: '2024-03-06', content: 'Dr. Rajesh Kumar will deliver a guest lecture on March 20, 2024.' }
    ],
    academic: [
        { type: 'academic', title: 'Semester Exams Schedule Released', date: '2024-03-10', content: 'Final semester examinations will begin from April 15, 2024.' },
        { type: 'academic', title: 'New Course Introduction - Data Science', date: '2024-03-07', content: 'B.Sc Data Science program starting from academic year 2024-25.' }
    ],
    events: [
        { type: 'events', title: 'Annual Cultural Fest - Utsav 2024', date: '2024-03-09', content: '3-day cultural festival from March 15-17, 2024.' },
        { type: 'events', title: 'Guest Lecture on AI Ethics', date: '2024-03-06', content: 'Dr. Rajesh Kumar will deliver a guest lecture on March 20, 2024.' }
    ],
    exams: [
        { type: 'exams', title: 'Mid-term Results Published', date: '2024-03-08', content: 'Mid-term semester results are now available on student portal.' }
    ]
};

// Show Notices
function showNotices(category) {
    const noticeContent = document.getElementById('noticeContent');
    const tabs = document.querySelectorAll('.notice-tab');

    // Update active tab
    tabs.forEach(tab => {
        tab.classList.remove('active');
        tab.classList.add('bg-gray-100');
    });
    event.target.classList.add('active');
    event.target.classList.remove('bg-gray-100');

    // Display notices
    const categoryNotices = notices[category] || notices.all;
    noticeContent.innerHTML = categoryNotices.map(notice => `
                <div class="border-l-4 border-blue-600 pl-4 py-2">
                    <div class="flex items-center justify-between mb-1">
                        <h4 class="font-semibold text-gray-800">${notice.title}</h4>
                        <span class="text-sm text-gray-500">${notice.date}</span>
                    </div>
                    <p class="text-gray-600">${notice.content}</p>
                </div>
            `).join('');
}

// Initialize notices
showNotices('all');

// Gallery Slider
let currentSlide = 0;
const slider = document.getElementById('gallerySlider');
const totalSlides = 4;

function updateSlider() {
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

// Auto-slide gallery
setInterval(nextSlide, 3000);

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / speed;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
};

// Intersection Observer for counter animation
const observerOptions = {
    threshold: 0.5
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            animateCounters();
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe the first counter
if (counters.length > 0) {
    counterObserver.observe(counters[0].parentElement.parentElement);
}

// Smooth scrolling for navigation links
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

// Add scroll animations
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card-hover');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize scroll animations
window.addEventListener('scroll', animateOnScroll);
animateOnScroll();

console.log('Prestige University Website Loaded! 🎓');
