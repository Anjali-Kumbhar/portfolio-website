// document.addEventListener('DOMContentLoaded', function () {
//     initNavigation();
//     initAnimations();
//     // ✅ Fixed slider
//     initContactForm(); 
//     initCounters();
//     initBadgeModal();
// });

// function initTestimonialSlider() {
//   const sliderInner = document.querySelector(".testimonials-slider-inner");
//   const slides = document.querySelectorAll(".testimonial-card");
//   let currentIndex = 0;
//   let totalSlides = slides.length;

//   function showSlide(index) {
//     // Move slider by 100% * index
//     sliderInner.style.transform = `translateX(-${index * 100}%)`;
//     currentIndex = index;
//   }

//   // Auto-slide every 5 seconds
//   setInterval(() => {
//     let nextIndex = (currentIndex + 1) % totalSlides;
//     showSlide(nextIndex);
//   }, 5000);

//   // Initialize first slide
//   showSlide(0);
// }



// // ✅ NAVIGATION & SCROLL
// function initNavigation() {
//     const hamburger = document.querySelector(".hamburger");
//     const navMenu = document.querySelector(".nav-menu");
//     const navLinks = document.querySelectorAll('.nav-link');

//     hamburger?.addEventListener('click', () => {
//         navMenu.classList.toggle('active');
//     });

//     navLinks.forEach(link => {
//         link.addEventListener('click', (e) => {
//             e.preventDefault();
//             const targetId = link.getAttribute('href');
//             const targetSection = document.querySelector(targetId);

//             if (targetSection) {
//                 targetSection.scrollIntoView({ behavior: 'smooth' });
//                 navMenu.classList.remove('active');
//             }
//         });
//     });

//     window.addEventListener('scroll', () => {
//         const sections = document.querySelectorAll('.section');
//         let current = '';

//         sections.forEach(section => {
//             const sectionTop = section.offsetTop;
//             if (pageYOffset >= sectionTop - 200) {
//                 current = section.getAttribute('id');
//             }
//         });

//         navLinks.forEach(link => {
//             link.classList.remove('active');
//             if (link.getAttribute('href') === `#${current}`) {
//                 link.classList.add('active');
//             }
//         });
//     });
// }

// // ✅ ANIMATIONS ON SCROLL
// function initAnimations() {
//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('animate-in');
//             }
//         });
//     }, { threshold: 0.1 });

//     document.querySelectorAll('.section-title, .skill-item, .framework-card, .project-card')
//         .forEach(el => observer.observe(el));

//     const skillObserver = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 const skillBar = entry.target;
//                 const level = skillBar.getAttribute('data-level');
//                 skillBar.style.width = level + '%';
//             }
//         });
//     }, { threshold: 0.5 });

//     document.querySelectorAll('.skill-bar').forEach(bar => skillObserver.observe(bar));
// }

// // ✅ COUNTERS
// function initCounters() {
//     const counters = document.querySelectorAll('.stat-number');

//     const counterObserver = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 const counter = entry.target;
//                 const target = parseInt(counter.getAttribute('data-target'));
//                 animateCounter(counter, target);
//                 counterObserver.unobserve(counter);
//             }
//         });
//     }, { threshold: 0.5 });

//     counters.forEach(counter => counterObserver.observe(counter));
// }

// function animateCounter(counter, target) {
//     let current = 0;
//     const increment = target / 100;
//     const timer = setInterval(() => {
//         current += increment;
//         if (current >= target) {
//             counter.textContent = target;
//             clearInterval(timer);
//         } else {
//             counter.textContent = Math.floor(current);
//         }
//     }, 20);
// }

// // ✅ CONTACT FORM
// function initContactForm() {
//     const contactForm = document.getElementById('contactForm');

//     contactForm?.addEventListener('submit', async (e) => {
//         e.preventDefault();

//         const formData = new FormData(contactForm);
//         const name = formData.get('name');
//         const email = formData.get('email');
//         const subject = formData.get('subject');
//         const message = formData.get('message');

//         if (!name || !email || !subject || !message) {
//             showNotification('Please fill in all fields', 'error');
//             return;
//         }

//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(email)) {
//             showNotification('Please enter a valid email address', 'error');
//             return;
//         }

//         const submitBtn = contactForm.querySelector('button[type="submit"]');
//         submitBtn.textContent = 'Sending...';
//         submitBtn.disabled = true;

//         try {
//             const response = await fetch(contactForm.action, {
//                 method: 'POST',
//                 body: formData,
//                 headers: { 'Accept': 'application/json' }
//             });

//             if (response.ok) {
//                 showNotification('✅ Message sent successfully!', 'success');
//                 contactForm.reset();
//             } else {
//                 showNotification('❌ Failed to send message. Try again later.', 'error');
//             }
//         } catch (error) {
//             showNotification('❌ Network error. Please try again.', 'error');
//         }

//         submitBtn.textContent = 'Send Message';
//         submitBtn.disabled = false;
//     });
// }

// // ✅ NOTIFICATIONS
// function showNotification(message, type = 'info') {
//     const existingNotification = document.querySelector('.notification');
//     if (existingNotification) existingNotification.remove();

//     const notification = document.createElement('div');
//     notification.className = `notification notification-${type}`;
//     notification.innerHTML = `
//         <div class="notification-content">
//             <span>${message}</span>
//             <button class="notification-close">&times;</button>
//         </div>
//     `;

//     document.body.appendChild(notification);
//     setTimeout(() => notification.classList.add('show'), 100);

//     setTimeout(() => {
//         notification.classList.remove('show');
//         setTimeout(() => notification.remove(), 300);
//     }, 5000);

//     notification.querySelector('.notification-close').addEventListener('click', () => {
//         notification.classList.remove('show');
//         setTimeout(() => notification.remove(), 300);
//     });
// }

// // ✅ BADGE MODAL
// function initBadgeModal() {
//     const badgeTiles = document.querySelectorAll('.badge-tile');
//     const badgeModal = document.getElementById('badgeModal');
//     const badgeModalClose = document.getElementById('badgeModalClose');
//     const badgeList = document.getElementById('badgeList');
//     const badgeModalTitle = document.getElementById('badgeModalTitle');
//     const badgeModalBg = document.querySelector('.badge-modal-bg');

//     badgeTiles.forEach(tile => {
//         tile.addEventListener('click', function (e) {
//             e.preventDefault();
//             e.stopPropagation();
//             const platform = tile.getAttribute('data-platform');
//             showBadgeModal(platform);
//         });
//     });

//     badgeModalClose.addEventListener('click', closeBadgeModal);
//     badgeModalBg.addEventListener('click', closeBadgeModal);

//     function showBadgeModal(platform) {
//         badgeModal.style.display = 'flex';
//         badgeModalTitle.textContent = `${capitalize(platform)} Badges`;
//         badgeList.innerHTML = '';
//         (badgeData[platform] || []).forEach(badge => {
//             const badgeDiv = document.createElement('div');
//             badgeDiv.innerHTML = `<img src="${badge.img}" alt="${badge.title}"><div class="badge-title">${badge.title}</div>`;
//             badgeList.appendChild(badgeDiv);
//         });
//         document.body.style.overflow = 'hidden';
//     }

//     function closeBadgeModal() {
//         badgeModal.style.display = 'none';
//         document.body.style.overflow = '';
//     }

//     function capitalize(str) {
//         return str.charAt(0).toUpperCase() + str.slice(1);
//     }
// }

// // ✅ BADGE DATA
// const badgeData = {
//     codechef: [
//         { img: 'images/codechefcertificate.jpg', title: '500 problems solver' },
//     ],
//     hackerearth: [
//         { img: 'images/java_1.png', title: 'Java Language Badge' },
//         { img: 'images/global_3.png', title: 'Programming Level' },
//         { img: 'images/basic_programming_4.png', title: '4 Star Badge' }
//     ],
//     hackerrank: [
//         { img: 'images/download (1).jpeg', title: 'Gold Badge of SQL' },
//         { img: 'images/downloadjava.png', title: 'Gold Badge of Java' },
//     ],
//     leetcode: []
// };

// // ✅ INLINE NOTIFICATION CSS
// const style = document.createElement('style');
// style.textContent = `
//     .notification {
//         position: fixed;
//         top: 20px;
//         right: 20px;
//         background: #333;
//         color: white;
//         padding: 15px 20px;
//         border-radius: 5px;
//         box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//         transform: translateX(100%);
//         transition: transform 0.3s ease;
//         z-index: 1000;
//         max-width: 300px;
//     }
//     .notification.show { transform: translateX(0); }
//     .notification-success { background: #4CAF50; }
//     .notification-error { background: #f44336; }
//     .notification-content { display: flex; align-items: center; justify-content: space-between; }
//     .notification-close {
//         background: none;
//         border: none;
//         color: white;
//         font-size: 18px;
//         cursor: pointer;
//         margin-left: 10px;
//     }
//     .animate-in { animation: fadeInUp 0.6s ease forwards; }
//     @keyframes fadeInUp {
//         from { opacity: 0; transform: translateY(30px); }
//         to { opacity: 1; transform: translateY(0); }
//     }
//     .skill-bar { transition: width 1.5s ease; }
// `;

//   const slides = document.querySelectorAll(".framework-slide");
//   const prevBtn = document.querySelector(".prev-btn");
//   const nextBtn = document.querySelector(".next-btn");

//   let currentIndex = 0;

//   function showSlide(index) {
//     slides.forEach(slide => slide.classList.remove("active"));
//     slides[index].classList.add("active");
//   }

//   nextBtn.addEventListener("click", () => {
//     currentIndex = (currentIndex + 1) % slides.length;
//     showSlide(currentIndex);
//   });

//   prevBtn.addEventListener("click", () => {
//     currentIndex = (currentIndex - 1 + slides.length) % slides.length;
//     showSlide(currentIndex);
//   });

//   // Show first slide initially
//   showSlide(currentIndex);


// document.addEventListener("DOMContentLoaded", function () {
//   const toggle = document.getElementById("darkModeToggle");
//   const body = document.body;

//   // Load preference from localStorage
//   const savedMode = localStorage.getItem("dark-mode");
//   if (savedMode === "enabled") {
//     body.classList.add("dark-mode");
//     toggle.textContent = "☀️";
//   }

//   toggle.addEventListener("click", () => {
//     body.classList.toggle("dark-mode");

//     if (body.classList.contains("dark-mode")) {
//       toggle.textContent = "☀️"; // Sun icon
//       localStorage.setItem("dark-mode", "enabled");
//     } else {
//       toggle.textContent = "🌙"; // Moon icon
//       localStorage.setItem("dark-mode", "disabled");
//     }
//   });
// });


// document.head.appendChild(style);
// function initAchievementSlider() {
//   const slider = document.querySelector("#achievementsSlider");
//   const slides = document.querySelectorAll(".achievement-card");
//   let currentIndex = 0;

//   // Only enable auto-slide if screen <= 768px
//   if (window.innerWidth <= 768) {
//     setInterval(() => {
//       currentIndex = (currentIndex + 1) % slides.length;
//       slider.scrollTo({
//         left: currentIndex * slider.offsetWidth,
//         behavior: "smooth"
//       });
//     }, 4000);
//   }
// }

// document.addEventListener("DOMContentLoaded", initAchievementSlider);

// ✅ CONTACT FORM
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    contactForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                showNotification('✅ Message sent successfully!', 'success');
                contactForm.reset();
            } else {
                showNotification('❌ Failed to send message. Try again later.', 'error');
            }
        } catch (error) {
            showNotification('❌ Network error. Please try again.', 'error');
        }

        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
    });
}

// ✅ NOTIFICATIONS
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);

    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

// Initialize the contact form
document.addEventListener('DOMContentLoaded', initContactForm);


// Minimal script for dark toggle + mobile nav + badge modal
const darkBtn = document.getElementById('darkModeToggle');
darkBtn?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  // optional: store preference
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// restore pref on load
const pref = localStorage.getItem('theme');
if (pref === 'dark') document.body.classList.add('dark');

// hamburger open/close (adds .nav-open on body)
const hamburger = document.querySelector('.hamburger');
hamburger?.addEventListener('click', () => document.body.classList.toggle('nav-open'));

// badge modal open/close (expects openBadge(src, title) and closeBadge() functions)
window.openBadge = (src, title) => {
  const modal = document.getElementById('badgeModal');
  document.getElementById('badgeImage').src = src;
  document.getElementById('badgeModalTitle').textContent = title;
  modal.classList.add('open');
};
window.closeBadge = () => {
  const modal = document.getElementById('badgeModal');
  modal.classList.remove('open');
};

document.querySelectorAll('.project-image a').forEach(a => {
  a.addEventListener('click', e => {
    // Only prevent navigation if a specific attribute is present
    if(a.dataset.video) { 
      e.preventDefault(); 
      // code to play video or open modal
    }
  });
});

