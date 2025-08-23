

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

