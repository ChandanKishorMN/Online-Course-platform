### You are an expert frontend engineer and UI/UX designer. Build a complete, multi-page, fully responsive ONLINE COURSE PLATFORM website called “SkillWave” using ONLY vanilla HTML, CSS, and JavaScript (no build tools, no frameworks). Keep the code clean, semantic, and well-commented so it is easy for a student to understand.

### FOLLOW THIS PROJECT STRUCTURE EXACTLY:

- project-folder/
  - index.html              (Home page)
  - courses.html            (Course listing page)
  - course-details.html     (Single course details page – use sample data)
  - login.html              (Login page)
  - signup.html             (Signup page)
  - dashboard.html          (User dashboard after login)
  - contact.html            (Contact page)
  - css/
      - styles.css
  - js/
      - script.js
  - assets/
      - images/  (put placeholder images and logos here, referenced from the HTML)

#### GENERAL REQUIREMENTS

### 1. TECHNOLOGIES
- Use HTML5, modern CSS (Flexbox and CSS Grid), and vanilla JavaScript.
- Do NOT use any backend or database; simulate data and “authentication” using JavaScript and localStorage.
- Use semantic HTML tags (header, nav, main, section, article, aside, footer).
- Add meaningful comments in HTML, CSS, and JS explaining important sections and logic.

### 2. GLOBAL DESIGN & UI/UX
- Create a clean, modern, professional design suitable for an online course platform (similar level of polish as platforms like Udemy / Coursera / Internshala).
- Use a consistent color palette (for example: primary = #4F46E5, secondary = #F97316, neutral grays for backgrounds).
- Use a clean, readable Google Font (e.g., “Inter” or “Poppins”) with clear hierarchy for headings, subheadings, and body text.
- Add smooth hover states for buttons and links (color change, shadow, or subtle scale).
- Use smooth page transitions and scroll animations (via CSS transitions + JavaScript intersection observers or simple scroll-triggered classes).
- Ensure excellent spacing, alignment, and visual hierarchy on all pages.

### 3. RESPONSIVE DESIGN
- The entire site must be fully responsive and look great on:
  - Mobile phones (≤ 480px)
  - Tablets (481–1024px)
  - Desktops (≥ 1025px)
- Implement a mobile-first layout, then enhance for larger screens.
- Use a responsive navigation bar with a hamburger menu on smaller screens.
- Test that all sections stack nicely and remain readable on small screens.

========================================
PAGE-BY-PAGE REQUIREMENTS
========================================

### A. INDEX.HTML – ANIMATED HOME PAGE WITH ADVANCED UI/UX

Goal: Visually impressive, animated landing page that could win “Best Project”.

Include:

## 1. Top Navigation Bar
- Logo on the left (text logo like “SkillWave”).
- Menu items: Home, Courses, Dashboard, Contact, Login/Signup.
- “Login” and “Sign Up” as prominent buttons on the right.
- Sticky navbar on scroll with a slightly different background and subtle shadow.

## 2.HERO SECTION (HIGHLY ANIMATED)
- Full-width hero with:
  - Headline about online learning (e.g., “Upgrade Your Skills with High-Quality Online Courses”).
  - Subheading describing the platform.
  - Primary CTA button: “Explore Courses”.
  - Secondary CTA button: “Enroll Now”.
- Add an ADVANCED ANIMATION:
  - Example: animated gradient background, floating shapes, or soft particle animation done with CSS + JS.
  - Optionally add scroll-triggered motion: when user scrolls, hero elements parallax slightly or fade/slide.
- Add a small stat bar (e.g., “100+ Courses”, “50+ Instructors”, “4.8 Average Rating”) with animated number counters.

## 3.FEATURED COURSES SECTION
- A “Featured Courses” grid with 3–6 course cards.
- Each course card shows:
  - Thumbnail image
  - Course title
  - Category (e.g., Web Development / Programming / AI)
  - Instructor name
  - Price
  - Average rating (stars) and number of reviews
- Add hover animation on cards (lift + shadow + subtle scale).

## 4. CATEGORIES HIGHLIGHT
- Show major categories in a visually appealing horizontal or grid layout:
  - Web Development
  - Programming
  - Artificial Intelligence
  - Data Science
  - Design
- Each category card has an icon, title, and short description.

## 5. STUDENT TESTIMONIALS SECTION
- 3–4 testimonials with:
  - Student name
  - Role (e.g., “B.E. CSE Student”)
  - Short feedback text
  - Star rating
- Use a simple slider/carousel or horizontal scroll on mobile.

## 6. CALL TO ACTION SECTION
- A strong CTA near the bottom encouraging users to sign up or explore courses.

## 7. FOOTER
- Include:
  - Short about text
  - Quick links (Home, Courses, Dashboard, Contact)
  - Social media icons (placeholder links)
  - Copyright text

### B. COURSES.HTML – COURSE LISTING PAGE

Goal: Show all available courses with filtering & search.

## 1. Search & Filter Bar
- Search input where users can type keywords to filter course titles/descriptions.
- Category dropdown (All, Web Development, Programming, AI, Data Science, Design).
- Optional: Sort dropdown (e.g., “Price: Low to High”, “Popularity”).

## 2. Course Grid
- Display multiple course cards using consistent card design from homepage.
- Each card must include:
  - Image
  - Title
  - Category
  - Instructor
  - Duration (e.g., “12 hours”)
  - Price
  - Average rating (stars)
  - “View Details” button linking to course-details.html (pass a sample course ID via query parameter or simulate selection in JS).

## 3. JavaScript Functionality
- Implement client-side search: typing in the search box filters visible courses in real time.
- Implement category filter and sort with JavaScript.
- Use a JavaScript data array/object to store sample course data.

### C. COURSE-DETAILS.HTML – COURSE DETAILS PAGE

Goal: Detailed view of a single course.

Include:

## 1. Course Header
- Course title
- Category tag
- Instructor info (name, short bio, profile image placeholder)
- Rating (stars + number of reviews)
- Price and an “Enroll Now” button.

## 2. Course Overview
- Long description of the course.
- Key highlights in bullet form.

## 3. Course Modules / Curriculum
- List or accordion of modules (e.g., “Module 1: Introduction”, “Module 2: HTML Basics”, etc.) with lesson counts.

## 4. Course Duration & Meta Info
- Duration (e.g., “12 hours of video content”)
- Level (Beginner / Intermediate / Advanced)
- Language
- Certificate info.

## 5. INTERACTIVE COURSE PREVIEW
- Include a “Course Preview” section:
  - Either an embedded video placeholder (no real video needed) with a play button animation,
  - Or a modal/popup that opens with a sample lesson description when “Preview Lesson” is clicked.

## 6. COURSE REVIEW SECTION
- Section where users can see reviews:
  - Display sample reviews (name, rating, short comment).
- Include a review form:
  - Name
  - Rating (1–5)
  - Comment textarea
  - “Submit Review” button
- Store new reviews in localStorage or a JS array and render them dynamically (no backend).

### D. LOGIN.HTML & SIGNUP.HTML – BASIC AUTHENTICATION FLOW

Goal: Simple front-end only authentication simulation.

## 1. SIGNUP PAGE
- Form fields:
  - Full Name
  - Email
  - Password
  - Confirm Password
- Basic front-end validation (non-empty, email format, password length, passwords match).
- On successful signup:
  - Save minimal user data to localStorage (e.g., name, email).
  - Redirect to login.html with a success message.

## 2. LOGIN PAGE
- Form fields:
  - Email
  - Password
- Validate against credentials stored in localStorage (simulate simple auth).
- On successful login:
  - Save a “loggedInUser” flag/data in localStorage.
  - Redirect to dashboard.html.

## 3.NAVIGATION STATE
- If user is logged in, navbar should show “Dashboard” and “Logout” instead of “Login/Signup”.
- Implement logout that clears login data and redirects to home or login page.

### E. DASHBOARD.HTML – USER DASHBOARD

Goal: Simple user dashboard showing user profile and enrolled courses.

Include:

## 1. User Welcome Section
- Display user’s name from localStorage (e.g., “Welcome, Rahul!”).
- Show basic profile info:
  - Name
  - Email
  - Placeholder avatar.

## 2.Enrolled Courses Section
- Show a list/grid of “Enrolled Courses” using sample data.
- Each card:
  - Course title
  - Progress bar (static or simulated, e.g., 20%, 60%).
  - “Continue” button (can link to course-details.html or do nothing).

## 3.Wishlist Section (ADVANCED FEATURE)
- Show saved courses the user added to wishlist from any course card.
- Data should be stored in localStorage so wishlist persists across reloads.

### F. CONTACT.HTML – CONTACT PAGE

Goal: Simple contact form for queries.

Include:

## 1. Contact Form
- Fields: Name, Email, Subject, Message.
- Basic front-end validation.
- On submit:
  - Prevent default.
  - Show a success toast/message like “Thank you! We have received your message.” (no real sending).

## 2. Contact Info
- Show platform email, phone placeholder, and address placeholder.
- Optional embedded map image placeholder.

========================================
##### ADVANCED FEATURES FOR EXTRA CREDIT
========================================

Implement the following OPTIONAL ADVANCED FEATURES to show off strong UI/UX and JavaScript skills:

## 1. DARK MODE TOGGLE
- Global light/dark mode toggle in the navbar.
- Smooth transition between themes.
- Store the user’s theme preference in localStorage and load it on page refresh.
- Apply dark mode styles consistently to all pages.

## 2. COURSE RATING SYSTEM
- Allow logged-in users to rate a course on course-details.html.
- When user selects a star rating and submits, update the average rating displayed (locally, no backend).
- Persist course ratings in localStorage.

## 3. WISHLIST FEATURE
- “Add to Wishlist” button on course cards (in courses.html and possibly home page featured section).
- When clicked, add course to the user’s wishlist stored in localStorage.
- Show wishlist items in dashboard.html under a “Wishlist” section.

## 4. COURSE SEARCH SYSTEM
- Implement robust client-side search on courses.html that filters by:
  - Course title
  - Category
  - Instructor name
- Optionally highlight matching keywords.

## 5. ANIMATED SCROLL & MICRO-INTERACTIONS
- Use scroll-triggered animations for sections on the homepage (fade-in, slide-in, etc.).
- Add micro-interactions:
  - Button press animations
  - Card hover states
  - Smooth scroll to sections when clicking navbar links.

========================================
##### JAVASCRIPT STRUCTURE (script.js)
========================================

## In script.js:
- Create a sample data structure (array of course objects) used across pages.
- Implement:
  - Navbar behavior (active link, mobile menu toggle).
  - Dark mode toggle logic.
  - Course search/filtering on courses.html.
  - Loading course details on course-details.html based on a selected course ID or a default course.
  - Login/Signup logic with localStorage.
  - Dashboard rendering (user info, enrolled courses, wishlist).
  - Review submission and display for courses.
  - Wishlist add/remove and persistence.
  - Any scroll-triggered animations (e.g., using IntersectionObserver or simple onscroll checks).

### FINAL EXPECTATIONS

- Generate all the files and folders as described.
- Ensure internal links between pages are correct.
- Make the design visually impressive with a highly animated, modern HOME PAGE that feels like a real startup-level online learning platform.
- Keep everything self-contained so it can be opened locally in a browser and graded as a pure frontend project.