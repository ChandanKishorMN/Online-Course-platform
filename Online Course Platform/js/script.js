/*
 * LearnDepth - Core Logic and Data
 * Handles: Course filtering, Auth simulation, Theme toggling, and Animations
 */

// Sample Data
const courses = [
    {
        id: 1,
        title: "Advanced Web Development 2024",
        category: "Web Development",
        instructor: "Sarah Drasner",
        price: "$89.99",
        rating: 4.9,
        reviews: 2450,
        image: "assets/images/web-dev.jpg",
        description: "Master modern web technologies from React to Node.js with hands-on projects."
    },
    {
        id: 2,
        title: "Python for Data Science & AI",
        category: "Data Science",
        instructor: "Andrew Ng",
        price: "$49.99",
        rating: 4.8,
        reviews: 1820,
        image: "assets/images/python.jpg",
        description: "Learn Python and libraries like NumPy, Pandas, and Scikit-Learn for data analysis."
    },
    {
        id: 3,
        title: "UI/UX Design Masterclass",
        category: "Design",
        instructor: "Gary Simon",
        price: "$64.99",
        rating: 4.7,
        reviews: 980,
        image: "assets/images/ui-ux.jpg",
        description: "Design stunning user interfaces and experiences using Figma and Adobe XD."
    },
    {
        id: 4,
        title: "Blockchain & Web3 Fundamentals",
        category: "Programming",
        instructor: "Vitalik Buterin",
        price: "$120.00",
        rating: 4.9,
        reviews: 560,
        image: "assets/images/blockchain.jpg",
        description: "Deep dive into smart contracts, Ethereum, and the future of the decentralized web."
    },
    {
        id: 5,
        title: "Machine Learning A-Z",
        category: "Artificial Intelligence",
        instructor: "Lex Fridman",
        price: "$99.99",
        rating: 4.8,
        reviews: 3100,
        image: "assets/images/ml.jpg",
        description: "Comprehensive guide to Machine Learning algorithms and their implementations."
    },
    {
        id: 6,
        title: "Copywriting for Marketing",
        category: "Business",
        instructor: "Ann Handley",
        price: "$45.00",
        rating: 4.6,
        reviews: 420,
        image: "assets/images/web-dev.jpg",
        description: "Write compelling copy that converts visitors into customers."
    },
    {
        id: 7,
        title: "Digital Marketing Strategy",
        category: "Business",
        instructor: "Seth Godin",
        price: "$55.00",
        rating: 4.8,
        reviews: 1200,
        image: "assets/images/python.jpg",
        description: "Learn how to build a brand and reach your audience effectively."
    },
    {
        id: 8,
        title: "Cyber Security Essentials",
        category: "Programming",
        instructor: "Kevin Mitnick",
        price: "$75.00",
        rating: 4.9,
        reviews: 890,
        image: "assets/images/blockchain.jpg",
        description: "Protect your data and systems with advanced security protocols."
    },
    {
        id: 9,
        title: "Graphic Design Fundamentals",
        category: "Design",
        instructor: "Chris Do",
        price: "$50.00",
        rating: 4.7,
        reviews: 1560,
        image: "assets/images/ui-ux.jpg",
        description: "Master the principles of design, color theory, and typography."
    }
];

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavbar();

    // Page specific initialization
    if (document.getElementById('featured-courses')) {
        renderFeaturedCourses();
    }

    if (document.getElementById('course-list')) {
        renderAllCourses(courses);
        initFilters();
    }

    if (document.getElementById('pomodoro-timer')) {
        initPomodoro();
    }

    // Initialize global innovative features
    initCursorGlow();
    initCommandPalette();
    initAIBotWidget();

    // Initialize animations AFTER rendering dynamic content
    setTimeout(() => {
        initScrollAnimations();
        init3DTilt();
    }, 100);
});

// 3D Tilt Effect for Cards
function init3DTilt() {
    const cards = document.querySelectorAll('.course-card, .glass.reveal');

    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.5s ease';
        });
    });
}

// Pomodoro Focus Timer Logic
function initPomodoro() {
    let timeLeft = 25 * 60;
    let timerId = null;
    let isWorking = true;

    const display = document.getElementById('timer-display');
    const status = document.getElementById('timer-status');
    const startBtn = document.getElementById('timer-start');
    const resetBtn = document.getElementById('timer-reset');

    function updateDisplay() {
        const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        display.innerText = `${m}:${s}`;
    }

    startBtn.addEventListener('click', () => {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
            startBtn.innerHTML = '<i class="fas fa-play"></i> Start focus';
            return;
        }

        startBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerId);
                timerId = null;
                isWorking = !isWorking;
                timeLeft = isWorking ? 25 * 60 : 5 * 60;
                status.innerText = isWorking ? 'Focus Time' : 'Short Break';
                status.style.color = isWorking ? 'var(--primary)' : '#10b981';
                startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
                updateDisplay();
                alert(isWorking ? 'Break over! Time to focus.' : 'Great job! Take a short break.');
            }
        }, 1000);
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerId);
        timerId = null;
        isWorking = true;
        timeLeft = 25 * 60;
        status.innerText = 'Focus Time';
        status.style.color = 'var(--primary)';
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start focus';
        updateDisplay();
    });

    updateDisplay();
}

// Theme Management
function initTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);

    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateThemeIcon(next);
        });
    }
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Navbar Scroll Effect
function initNavbar() {
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Simple placeholder)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
        });
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Render Functions
function renderFeaturedCourses() {
    const container = document.getElementById('featured-courses');
    if (!container) return;

    // Show first 3 for home page
    const featured = courses.slice(0, 3);
    container.innerHTML = featured.map(course => createCourseCard(course)).join('');
}

function renderAllCourses(data) {
    const container = document.getElementById('course-list');
    if (!container) return;
    container.innerHTML = data.map(course => createCourseCard(course)).join('');
    // Re-init animations for filtered items
    setTimeout(() => {
        initScrollAnimations();
        init3DTilt();
    }, 50);
}

function createCourseCard(course) {
    return `
        <div class="course-card glass reveal">
            <img src="${course.image}" alt="${course.title}" class="course-img">
            <div class="course-info">
                <span class="course-tag">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">${course.description.substring(0, 80)}...</p>
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star-half-alt"></i>
                    <span style="color: var(--text-muted); margin-left: 0.5rem">(${course.reviews})</span>
                </div>
                <div class="course-meta">
                    <span style="font-weight: 700; color: var(--text-dark); font-size: 1.1rem">${course.price}</span>
                    <a href="course-details.html?id=${course.id}" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.85rem">View Details</a>
                </div>
            </div>
        </div>
    `;
}

// Filters for Courses Page
function initFilters() {
    const search = document.getElementById('course-search');
    const categoryFilter = document.getElementById('category-filter');

    const filterData = () => {
        const query = search.value.toLowerCase();
        const category = categoryFilter.value;

        const filtered = courses.filter(c => {
            const matchesQuery = c.title.toLowerCase().includes(query) || c.instructor.toLowerCase().includes(query);
            const matchesCategory = category === 'All' || c.category === category;
            return matchesQuery && matchesCategory;
        });

        renderAllCourses(filtered);
    };

    if (search) search.addEventListener('input', filterData);
    if (categoryFilter) categoryFilter.addEventListener('change', filterData);
}

// Auth Simulation
function signup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;

    const user = { name, email };
    localStorage.setItem('user', JSON.stringify(user));
    alert('Signup successful! Please login.');
    window.location.href = 'login.html';
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;

    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email === email) {
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid credentials!');
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}

// 3D Tilt Effect for Cards
function init3DTilt() {
    const cards = document.querySelectorAll('.course-card, .glass');

    cards.forEach(card => {
        if (card.id === 'pomodoro-timer') return; // Skip timer

        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.5s ease';
        });
    });
}

// Pomodoro Focus Timer Logic
function initPomodoro() {
    let timeLeft = 25 * 60;
    let timerId = null;
    let isWorking = true;

    const display = document.getElementById('timer-display');
    const status = document.getElementById('timer-status');
    const startBtn = document.getElementById('timer-start');
    const resetBtn = document.getElementById('timer-reset');

    if (!display) return;

    function updateDisplay() {
        const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        display.innerText = `${m}:${s}`;
    }

    startBtn.addEventListener('click', () => {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
            startBtn.innerHTML = '<i class="fas fa-play"></i> Start focus';
            return;
        }

        startBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerId);
                timerId = null;
                isWorking = !isWorking;
                timeLeft = isWorking ? 25 * 60 : 5 * 60;
                status.innerText = isWorking ? 'Focus Time' : 'Short Break';
                status.style.color = isWorking ? 'var(--primary)' : '#10b981';
                startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
                updateDisplay();
                alert(isWorking ? 'Break over! Time to focus.' : 'Great job! Take a short break.');
            }
        }, 1000);
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerId);
        timerId = null;
        isWorking = true;
        timeLeft = 25 * 60;
        status.innerText = 'Focus Time';
        status.style.color = 'var(--primary)';
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start focus';
        updateDisplay();
    });

    updateDisplay();
}

// Global Cursor Glow Effect
function initCursorGlow() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    window.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            glow.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
        });
    });
}

// Global Command Palette (Ctrl+K)
function initCommandPalette() {
    const palette = document.createElement('div');
    palette.className = 'command-palette-overlay';
    palette.innerHTML = `
        <div class="command-palette glass">
            <div class="palette-header">
                <i class="fas fa-search"></i>
                <input type="text" id="palette-input" placeholder="Search courses, pages, or commands..." autocomplete="off">
                <span class="esc-hint">ESC</span>
            </div>
            <div class="palette-results" id="palette-results">
                <div class="palette-hint">Type a command or course name...</div>
            </div>
        </div>
    `;
    document.body.appendChild(palette);

    const input = document.getElementById('palette-input');
    const resultsContainer = document.getElementById('palette-results');
    let isPaletteOpen = false;

    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            togglePalette();
        }
        if (e.key === 'Escape' && isPaletteOpen) {
            togglePalette();
        }
    });

    palette.addEventListener('click', (e) => {
        if (e.target === palette) togglePalette();
    });

    function togglePalette() {
        isPaletteOpen = !isPaletteOpen;
        palette.classList.toggle('active', isPaletteOpen);
        if (isPaletteOpen) {
            input.value = '';
            resultsContainer.innerHTML = '<div class="palette-hint">Try searching for "web dev" or "dashboard"</div>';
            setTimeout(() => input.focus(), 50);
        } else {
            input.blur();
        }
    }

    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (!query) {
            resultsContainer.innerHTML = '<div class="palette-hint">Try searching for "web dev" or "dashboard"</div>';
            return;
        }

        let html = '';
        const pages = [
            { title: 'Home Page', url: 'index.html', icon: 'fa-home' },
            { title: 'Student Dashboard', url: 'dashboard.html', icon: 'fa-chart-pie' },
            { title: 'All Courses', url: 'courses.html', icon: 'fa-book' },
            { title: 'Contact Support', url: 'contact.html', icon: 'fa-envelope' },
        ];

        const matchedPages = pages.filter(p => p.title.toLowerCase().includes(query));
        if (matchedPages.length > 0) {
            html += '<div class="palette-section">Quick Links</div>';
            matchedPages.forEach(p => {
                html += `<a href="${p.url}" class="palette-item"><i class="fas ${p.icon}"></i> ${p.title}</a>`;
            });
        }

        const matchedCourses = courses.filter(c => c.title.toLowerCase().includes(query) || c.category.toLowerCase().includes(query));
        if (matchedCourses.length > 0) {
            html += '<div class="palette-section">Courses</div>';
            matchedCourses.slice(0, 4).forEach(c => {
                html += `<a href="course-details.html?id=${c.id}" class="palette-item"><i class="fas fa-graduation-cap"></i> ${c.title}</a>`;
            });
        }

        if (html === '') {
            html = '<div class="palette-hint"><i class="fas fa-ghost" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 1rem; display: block;"></i> No results found for "' + query + '"</div>';
        }

        resultsContainer.innerHTML = html;
    });
}

// Advanced AI Helper Functions
async function callGeminiAPI(prompt, apiKey, context = "") {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const systemPrompt = "You are the LearnDepth AI Tutor, an advanced, friendly, and highly intelligent educational assistant. Provide helpful, accurate, and concise educational answers. Use markdown formatting for readability. " + context;
    const payload = {
        contents: [{ parts: [{ text: systemPrompt + " The user asks: " + prompt }] }]
    };
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (data.error) {
            return `API Error: ${data.error.message}`;
        }
        return data.candidates[0].content.parts[0].text;
    } catch (e) {
        return "Network or API Error. Please check your connection and try again.";
    }
}

function parseMarkdown(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code style="background:rgba(0,0,0,0.1);padding:2px 4px;border-radius:4px;color:var(--primary);">$1</code>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>');
}

// Global Floating AI Bot Widget
function initAIBotWidget() {
    const rawHtml = `
        <div class="ai-widget-btn" id="ai-widget-btn" title="Ask AI Tutor">
            <i class="fas fa-robot"></i>
        </div>
        <div class="ai-chat-window" id="ai-chat-window">
            <div style="padding: 1rem 1.5rem; background: linear-gradient(135deg, var(--primary), #a855f7); color: white; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    <div style="width: 35px; height: 35px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center;"><i class="fas fa-robot"></i></div>
                    <div>
                        <h3 style="font-size: 1.05rem; font-weight: 800; line-height: 1;">LearnDepth AI</h3>
                        <p style="font-size: 0.75rem; opacity: 0.9; margin-top: 0.2rem;">Powered by Gemini</p>
                    </div>
                </div>
                <div>
                    <i class="fas fa-cog" id="ai-settings-btn" style="cursor: pointer; font-size: 1.1rem; margin-right: 0.8rem;" title="API Settings"></i>
                    <i class="fas fa-times" id="ai-close-btn" style="cursor: pointer; font-size: 1.2rem;" title="Close"></i>
                </div>
            </div>
            
            <div id="global-ai-messages" style="flex: 1; padding: 1rem; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; background: var(--bg-light); scroll-behavior: smooth;">
                <div style="display: flex; gap: 0.8rem; max-width: 90%;">
                    <div style="width: 28px; height: 28px; background: linear-gradient(135deg, var(--primary), #a855f7); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.7rem; flex-shrink: 0;"><i class="fas fa-robot"></i></div>
                    <div style="background: var(--card-bg); padding: 0.9rem; border-radius: 0 12px 12px 12px; border: 1px solid var(--glass-border); font-size: 0.9rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); color: var(--text-dark);">
                        Hi! I am the <strong>LearnDepth Advanced AI Tutor</strong>, an intelligent assistant built to answer any of your questions correctly, summarize content, and clear your doubts! How can I help today?
                    </div>
                </div>
            </div>

            <div style="padding: 0.8rem; border-top: 1px solid var(--glass-border); display: flex; gap: 0.5rem; background: var(--card-bg);">
                <button id="global-ai-summarize" class="btn btn-outline" style="padding: 0.5rem; font-size: 0.8rem; flex: 1; border-radius: 8px;"><i class="fas fa-file-alt"></i> Summarize</button>
                <button id="global-ai-doubt" class="btn btn-outline" style="padding: 0.5rem; font-size: 0.8rem; flex: 1; border-radius: 8px;"><i class="fas fa-question-circle"></i> Ask Doubt</button>
            </div>
            
            <div style="padding: 0.8rem; border-top: 1px solid var(--glass-border); display: flex; gap: 0.5rem; background: var(--bg-light);">
                <input type="text" id="global-ai-input" placeholder="Ask any question (like ChatGPT)..." style="flex: 1; padding: 0.8rem 1rem; border-radius: 20px; border: 1px solid var(--glass-border); background: var(--card-bg); font-size: 0.9rem; outline: none; color: var(--text-dark);">
                <button id="global-ai-send" style="width: 45px; height: 45px; border-radius: 50%; border: none; background: var(--primary); color: white; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    const wrap = document.createElement('div');
    wrap.innerHTML = rawHtml;
    document.body.appendChild(wrap);

    const btn = document.getElementById('ai-widget-btn');
    const windowEl = document.getElementById('ai-chat-window');
    const closeBtn = document.getElementById('ai-close-btn');
    const settingsBtn = document.getElementById('ai-settings-btn');
    const input = document.getElementById('global-ai-input');
    const sendBtn = document.getElementById('global-ai-send');
    const messages = document.getElementById('global-ai-messages');

    let isOpen = false;

    btn.addEventListener('click', () => {
        isOpen = !isOpen;
        windowEl.classList.toggle('active', isOpen);
        if (isOpen) setTimeout(() => input.focus(), 50);
    });

    closeBtn.addEventListener('click', () => {
        isOpen = false;
        windowEl.classList.remove('active');
    });

    settingsBtn.addEventListener('click', () => {
        const currentKey = localStorage.getItem('learndepth_gemini_key') || "";
        const newKey = prompt("Advanced AI Settings\n\nPlease enter your Google Gemini API Key to enable real ChatGPT-like intelligence. (Get yours at aistudio.google.com)\n\nAPI Key:", currentKey);
        if (newKey !== null) {
            localStorage.setItem('learndepth_gemini_key', newKey.trim());
            if (newKey.trim()) {
                addMsg('bot', "✅ Setup successful! I am now connected to the Gemini Advanced Model and ready to answer any question correctly.");
            } else {
                addMsg('bot', "API Key cleared. Advanced intelligence disabled.");
            }
        }
    });

    function addMsg(sender, text) {
        const div = document.createElement('div');
        if (sender === 'user') {
            div.style.cssText = "display: flex; gap: 0.8rem; max-width: 90%; align-self: flex-end; flex-direction: row-reverse;";
            div.innerHTML = `
                <div style="width: 28px; height: 28px; background: var(--text-dark); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.7rem; flex-shrink: 0;"><i class="fas fa-user"></i></div>
                <div style="background: var(--primary); color: white; padding: 0.9rem; border-radius: 12px 0 12px 12px; font-size: 0.9rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">${text}</div>
            `;
        } else {
            div.style.cssText = "display: flex; gap: 0.8rem; max-width: 90%;";
            div.innerHTML = `
                <div style="width: 28px; height: 28px; background: linear-gradient(135deg, var(--primary), #a855f7); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.7rem; flex-shrink: 0;"><i class="fas fa-robot"></i></div>
                <div style="background: var(--card-bg); padding: 0.9rem; border-radius: 0 12px 12px 12px; border: 1px solid var(--glass-border); font-size: 0.9rem; color: var(--text-dark); box-shadow: 0 2px 4px rgba(0,0,0,0.05); line-height: 1.5;">${text}</div>
            `;
        }
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function appendTyping() {
        const t = document.createElement('div');
        t.id = 'global-typing';
        t.style.cssText = "display: flex; gap: 0.8rem; max-width: 90%;";
        t.innerHTML = `
            <div style="width: 28px; height: 28px; background: linear-gradient(135deg, var(--primary), #a855f7); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.7rem;"><i class="fas fa-robot"></i></div>
            <div style="background: var(--card-bg); padding: 0.8rem; border-radius: 0 12px 12px 12px; display: flex; gap: 4px; align-items: center; border: 1px solid var(--glass-border);">
                <span style="display:block;width:6px;height:6px;background:var(--text-muted);border-radius:50%;animation: pulse 1s infinite alternate;"></span>
                <span style="display:block;width:6px;height:6px;background:var(--text-muted);border-radius:50%;animation: pulse 1s infinite alternate 0.2s;"></span>
                <span style="display:block;width:6px;height:6px;background:var(--text-muted);border-radius:50%;animation: pulse 1s infinite alternate 0.4s;"></span>
            </div>
        `;
        messages.appendChild(t);
        messages.scrollTop = messages.scrollHeight;
    }

    function removeTyping() {
        const t = document.getElementById('global-typing');
        if (t) t.remove();
    }

    // Connect to actual LLM
    async function processUserPrompt(text) {
        addMsg('user', text);
        input.value = '';
        appendTyping();

        const apiKey = localStorage.getItem('learndepth_gemini_key');
        if (!apiKey) {
            setTimeout(() => {
                removeTyping();
                addMsg('bot', "To use the Advanced AI Tutor (like ChatGPT), you need to set your API Key.<br><br>Click the ⚙️ <strong>Gear Icon</strong> at the top right of this chat window to enter your Gemini API key. <a href='https://aistudio.google.com/app/apikey' target='_blank' style='color:var(--primary);text-decoration:underline;'>Get one for free here</a>.");
            }, 800);
            return;
        }

        const reply = await callGeminiAPI(text, apiKey, "Provide a general educational explanation.");
        removeTyping();
        addMsg('bot', parseMarkdown(reply));
    }

    function handleSend() {
        if (!input.value.trim()) return;
        processUserPrompt(input.value.trim());
    }

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });

    document.getElementById('global-ai-summarize').addEventListener('click', () => {
        processUserPrompt("Can you summarize the core concept of what I'm learning right now? Give me a concise breakdown.");
    });

    document.getElementById('global-ai-doubt').addEventListener('click', () => {
        addMsg('user', "I have a doubt.");
        appendTyping();
        setTimeout(() => {
            removeTyping();
            addMsg('bot', "I'm ready! Please type your specific question or doubt in the chat below. Since I'm connected to the Advanced Gemini Model, I can answer practically anything accurately.");
            input.focus();
        }, 600);
    });
}
