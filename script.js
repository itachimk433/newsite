// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Dynamic News Loading
const loadMoreButton = document.getElementById('loadMoreNews');
const newsGrid = document.getElementById('newsGrid');

const createNewsCard = (tag, title, content) => {
    const article = document.createElement('article');
    article.classList.add('news-card');
    article.innerHTML = `
        <span class="tag">${tag}</span>
        <h3>${title}</h3>
        <p>${content}</p>
        <a href="#">Read More →</a>
    `;
    return article;
};

loadMoreButton.addEventListener('click', function(e) {
    e.preventDefault();
    const newCard = createNewsCard(
        'Global', 
        'New report highlights urgent need for climate action', 
        'Scientists warn that current efforts are insufficient to meet the 1.5°C target, urging immediate policy changes.'
    );
    newsGrid.appendChild(newCard);
    // Optional: Hide button after a few loads or fetch real data
    // if (newsGrid.children.length >= 6) {
    //     loadMoreButton.style.display = 'none';
    // }
});

// Client-Side Form Validation
const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');

const validateForm = (event, emailId, passwordId) => {
    event.preventDefault(); // Prevent actual form submission

    const emailInput = document.getElementById(emailId);
    const passwordInput = document.getElementById(passwordId);

    if (emailInput.value.trim() === '' || passwordInput.value.trim() === '') {
        alert('Please fill in all fields.');
        return false;
    } else {
        alert('Form submitted successfully! (This is a demo, no actual submission)');
        // In a real application, you would send data to a server here
        // event.target.submit(); // Uncomment to allow actual submission after validation
        return true;
    }
};

signupForm.addEventListener('submit', (e) => validateForm(e, 'signupEmail', 'signupPassword'));
loginForm.addEventListener('submit', (e) => validateForm(e, 'loginEmail', 'loginPassword'));
