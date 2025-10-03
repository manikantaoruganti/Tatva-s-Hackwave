// Global variables
let currentUser = null;
let currentQuestion = 0;
let answers = [];
let quizActive = false;
let currentStory = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    initializeNavigation();
    initializeAnimations();
    initializeCarousel();
    initializeTabs();
    initializeFilters();
    populateContent();
    checkAuthState();
    
    // Counter animations for hero stats
    animateCounters();
    
    // Smooth scroll for hero scroll indicator
    document.querySelector('.hero-scroll').addEventListener('click', () => {
        scrollToSection('about');
    });
});

// Authentication Functions
function initializeAuth() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
}

function checkAuthState() {
    if (currentUser) {
        updateAuthUI();
        loadUserProgress();
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation (in real app, this would be server-side)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthUI();
        closeModal('loginModal');
        showNotification('Welcome back!', 'success');
        loadUserProgress();
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showNotification('Email already registered', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        joinDate: new Date().toISOString(),
        progress: {
            quizCompleted: false,
            careerRecommendation: null,
            coursesStarted: [],
            achievements: []
        }
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    updateAuthUI();
    closeModal('signupModal');
    showNotification('Account created successfully!', 'success');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showNotification('Logged out successfully', 'success');
}

function updateAuthUI() {
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        signupBtn.style.display = 'none';
        userMenu.style.display = 'flex';
        userName.textContent = currentUser.name;
    } else {
        loginBtn.style.display = 'inline-block';
        signupBtn.style.display = 'inline-block';
        userMenu.style.display = 'none';
    }
}

function loadUserProgress() {
    if (!currentUser) return;
    
    // Load user's quiz progress
    if (currentUser.progress.quizCompleted && currentUser.progress.careerRecommendation) {
        // User has completed quiz, could show quick access to results
    }
}

function saveUserProgress() {
    if (!currentUser) return;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
}

// Navigation Functions
function initializeNavigation() {
    // Mobile menu toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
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
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-bottom');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    document.querySelectorAll('section, .about-card, .career-card, .learning-card, .resource-card').forEach(el => {
        observer.observe(el);
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const current = parseInt(counter.textContent);
        const increment = target / 100;
        
        if (current < target) {
            counter.textContent = Math.ceil(current + increment);
            setTimeout(() => animateCounter(counter), 20);
        } else {
            counter.textContent = target + (target === 95 ? '%' : '+');
        }
    };
    
    // Animate counters when they come into view
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => counterObserver.observe(counter));
}

// Tab Functions
function initializeTabs() {
    // Learning path tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active class from all tabs and panes
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding pane
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Filter Functions
function initializeFilters() {
    // Career filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active filter button
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter careers
            filterCareers(filter);
        });
    });
    
    // Resource category filters
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            
            // Update active category button
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter resources
            filterResources(category);
        });
    });
}

function filterCareers(filter) {
    const careers = document.querySelectorAll('.career-card');
    
    careers.forEach(career => {
        if (filter === 'all' || career.classList.contains(filter)) {
            career.style.display = 'block';
            setTimeout(() => {
                career.style.opacity = '1';
                career.style.transform = 'translateY(0)';
            }, 100);
        } else {
            career.style.opacity = '0';
            career.style.transform = 'translateY(20px)';
            setTimeout(() => {
                career.style.display = 'none';
            }, 300);
        }
    });
}

function filterResources(category) {
    const resources = document.querySelectorAll('.resource-card');
    
    resources.forEach(resource => {
        if (category === 'all' || resource.classList.contains(category)) {
            resource.style.display = 'block';
            setTimeout(() => {
                resource.style.opacity = '1';
                resource.style.transform = 'translateY(0)';
            }, 100);
        } else {
            resource.style.opacity = '0';
            resource.style.transform = 'translateY(20px)';
            setTimeout(() => {
                resource.style.display = 'none';
            }, 300);
        }
    });
}

// Content Population Functions
function populateContent() {
    populateCareers();
    populateResources();
    populateJobs();
    populateSalaryData();
}

function populateCareers() {
    const careersGrid = document.getElementById('careersGrid');
    const careers = [
        {
            title: 'Data Scientist',
            icon: 'fas fa-chart-line',
            description: 'Analyze complex data to extract business insights and build predictive models',
            salary: '$95,000 - $165,000',
            growth: '+22%',
            category: 'technical'
        },
        {
            title: 'Machine Learning Engineer',
            icon: 'fas fa-brain',
            description: 'Design and implement scalable machine learning systems and infrastructure',
            salary: '$110,000 - $180,000',
            growth: '+21%',
            category: 'technical'
        },
        {
            title: 'AI Researcher',
            icon: 'fas fa-microscope',
            description: 'Conduct cutting-edge research to advance the field of artificial intelligence',
            salary: '$120,000 - $200,000',
            growth: '+15%',
            category: 'research'
        },
        {
            title: 'AI Product Manager',
            icon: 'fas fa-cogs',
            description: 'Lead the development and strategy of AI-powered products and features',
            salary: '$130,000 - $220,000',
            growth: '+19%',
            category: 'product'
        },
        {
            title: 'AI Consultant',
            icon: 'fas fa-users',
            description: 'Advise organizations on AI strategy, implementation, and transformation',
            salary: '$100,000 - $200,000',
            growth: '+11%',
            category: 'business'
        },
        {
            title: 'Computer Vision Engineer',
            icon: 'fas fa-eye',
            description: 'Develop systems that can interpret and understand visual information',
            salary: '$115,000 - $190,000',
            growth: '+25%',
            category: 'technical'
        },
        {
            title: 'NLP Engineer',
            icon: 'fas fa-comments',
            description: 'Build systems that understand and process human language',
            salary: '$105,000 - $175,000',
            growth: '+23%',
            category: 'technical'
        },
        {
            title: 'AI Ethics Specialist',
            icon: 'fas fa-balance-scale',
            description: 'Ensure AI systems are developed and deployed responsibly',
            salary: '$90,000 - $150,000',
            growth: '+18%',
            category: 'research'
        }
    ];
    
    careersGrid.innerHTML = careers.map(career => `
        <div class="career-card ${career.category}" onclick="showRoadmap('${career.title.toLowerCase().replace(/\s+/g, '-')}')">
            <div class="career-icon">
                <i class="${career.icon}"></i>
            </div>
            <h3>${career.title}</h3>
            <p>${career.description}</p>
            <div class="career-meta">
                <span class="salary-range">${career.salary}</span>
                <span class="growth-rate">${career.growth}</span>
            </div>
        </div>
    `).join('');
}

function populateResources() {
    const resourcesGrid = document.getElementById('resourcesGrid');
    const resources = [
        {
            title: 'Machine Learning Course',
            type: 'Course',
            description: 'Comprehensive introduction to machine learning algorithms and applications',
            rating: '★★★★★',
            price: 'Free',
            image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'courses'
        },
        {
            title: 'Deep Learning Specialization',
            type: 'Course',
            description: 'Master deep neural networks and their applications',
            rating: '★★★★★',
            price: '$49/month',
            image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'courses'
        },
        {
            title: 'Hands-On Machine Learning',
            type: 'Book',
            description: 'Practical guide to machine learning with Python',
            rating: '★★★★☆',
            price: '$32.99',
            image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'books'
        },
        {
            title: 'TensorFlow',
            type: 'Tool',
            description: 'Open-source machine learning framework by Google',
            rating: '★★★★★',
            price: 'Free',
            image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'tools'
        },
        {
            title: 'ImageNet Dataset',
            type: 'Dataset',
            description: 'Large visual database for computer vision research',
            rating: '★★★★★',
            price: 'Free',
            image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'datasets'
        },
        {
            title: 'Attention Is All You Need',
            type: 'Paper',
            description: 'Seminal paper introducing the Transformer architecture',
            rating: '★★★★★',
            price: 'Free',
            image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'papers'
        },
        {
            title: 'Python for Data Science',
            type: 'Course',
            description: 'Learn Python programming for data analysis and machine learning',
            rating: '★★★★☆',
            price: 'Free',
            image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'courses'
        },
        {
            title: 'AI for Everyone',
            type: 'Course',
            description: 'Non-technical introduction to AI for business professionals',
            rating: '★★★★☆',
            price: '$39/month',
            image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
            category: 'courses'
        }
    ];
    
    resourcesGrid.innerHTML = resources.map(resource => `
        <div class="resource-card ${resource.category}">
            <div class="resource-image">
                <img src="${resource.image}" alt="${resource.title}">
            </div>
            <div class="resource-content">
                <div class="resource-type">${resource.type}</div>
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>
                <div class="resource-meta">
                    <span class="resource-rating">${resource.rating}</span>
                    <span class="resource-price ${resource.price === 'Free' ? '' : 'paid'}">${resource.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function populateJobs() {
    const jobsList = document.getElementById('jobsList');
    const jobs = [
        {
            title: 'Senior Data Scientist',
            company: 'TechCorp',
            location: 'San Francisco, CA',
            type: 'Full-time',
            level: 'senior',
            salary: '$150,000 - $180,000',
            description: 'Lead data science initiatives and build ML models for customer insights.',
            tags: ['Python', 'ML', 'Statistics', 'SQL']
        },
        {
            title: 'ML Engineer',
            company: 'AI Startup',
            location: 'Remote',
            type: 'Full-time',
            level: 'mid',
            salary: '$120,000 - $150,000',
            description: 'Design and deploy machine learning systems at scale.',
            tags: ['TensorFlow', 'Python', 'Docker', 'AWS']
        },
        {
            title: 'AI Research Intern',
            company: 'University Lab',
            location: 'Boston, MA',
            type: 'Contract',
            level: 'entry',
            salary: '$25/hour',
            description: 'Assist in cutting-edge AI research projects.',
            tags: ['Research', 'PyTorch', 'Mathematics', 'NLP']
        },
        {
            title: 'AI Product Manager',
            company: 'Big Tech Co',
            location: 'Seattle, WA',
            type: 'Full-time',
            level: 'senior',
            salary: '$160,000 - $220,000',
            description: 'Drive AI product strategy and work with engineering teams.',
            tags: ['Product Strategy', 'AI/ML', 'Leadership', 'Analytics']
        },
        {
            title: 'Computer Vision Engineer',
            company: 'Autonomous Vehicles Inc',
            location: 'Detroit, MI',
            type: 'Full-time',
            level: 'mid',
            salary: '$130,000 - $160,000',
            description: 'Develop computer vision algorithms for autonomous driving.',
            tags: ['Computer Vision', 'OpenCV', 'Deep Learning', 'C++']
        }
    ];
    
    jobsList.innerHTML = jobs.map(job => `
        <div class="job-card">
            <div class="job-header">
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <p class="job-company">${job.company}</p>
                </div>
                <div class="job-salary">${job.salary}</div>
            </div>
            <div class="job-details">
                <div class="job-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${job.location}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-briefcase"></i>
                    <span>${job.type}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-layer-group"></i>
                    <span>${job.level.charAt(0).toUpperCase() + job.level.slice(1)} Level</span>
                </div>
            </div>
            <p class="job-description">${job.description}</p>
            <div class="job-tags">
                ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function populateSalaryData() {
    const salaryChart = document.getElementById('salaryChart');
    const salaryData = [
        { role: 'Data Scientist', salary: 130000, percentage: 75 },
        { role: 'ML Engineer', salary: 145000, percentage: 85 },
        { role: 'AI Researcher', salary: 160000, percentage: 95 },
        { role: 'AI Product Manager', salary: 175000, percentage: 100 },
        { role: 'Computer Vision Engineer', salary: 140000, percentage: 80 },
        { role: 'NLP Engineer', salary: 135000, percentage: 78 }
    ];
    
    salaryChart.innerHTML = salaryData.map(item => `
        <div class="salary-bar">
            <div class="salary-label">${item.role}</div>
            <div class="salary-visual">
                <div class="salary-fill" style="width: ${item.percentage}%"></div>
            </div>
            <div class="salary-amount">$${item.salary.toLocaleString()}</div>
        </div>
    `).join('');
}

// Career Roadmap Functions
function showRoadmap(careerType) {
    const roadmapContainer = document.getElementById('roadmapContainer');
    const roadmapTitle = document.getElementById('roadmapTitle');
    const roadmapContent = document.getElementById('roadmapContent');
    
    const roadmaps = {
        'data-scientist': {
            title: 'Data Scientist Career Roadmap',
            steps: [
                {
                    phase: 'Foundation (0-6 months)',
                    title: 'Learn the Basics',
                    description: 'Master fundamental programming and statistics concepts',
                    skills: ['Python', 'SQL', 'Statistics', 'Excel']
                },
                {
                    phase: 'Intermediate (6-12 months)',
                    title: 'Data Analysis & Visualization',
                    description: 'Learn to clean, analyze, and visualize data effectively',
                    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Tableau']
                },
                {
                    phase: 'Advanced (1-2 years)',
                    title: 'Machine Learning',
                    description: 'Build and deploy predictive models',
                    skills: ['Scikit-learn', 'Feature Engineering', 'Model Evaluation', 'MLOps']
                },
                {
                    phase: 'Expert (2+ years)',
                    title: 'Specialization',
                    description: 'Focus on specific domains and advanced techniques',
                    skills: ['Deep Learning', 'Big Data', 'Domain Expertise', 'Leadership']
                }
            ]
        },
        'machine-learning-engineer': {
            title: 'Machine Learning Engineer Roadmap',
            steps: [
                {
                    phase: 'Foundation (0-6 months)',
                    title: 'Programming & CS Fundamentals',
                    description: 'Strong programming foundation and computer science concepts',
                    skills: ['Python', 'Data Structures', 'Algorithms', 'Git']
                },
                {
                    phase: 'Intermediate (6-12 months)',
                    title: 'ML & Software Engineering',
                    description: 'Combine ML knowledge with software engineering practices',
                    skills: ['ML Algorithms', 'APIs', 'Testing', 'Docker']
                },
                {
                    phase: 'Advanced (1-2 years)',
                    title: 'MLOps & Deployment',
                    description: 'Deploy and maintain ML systems in production',
                    skills: ['CI/CD', 'Cloud Platforms', 'Monitoring', 'Scaling']
                },
                {
                    phase: 'Expert (2+ years)',
                    title: 'System Architecture',
                    description: 'Design large-scale ML systems and infrastructure',
                    skills: ['System Design', 'Microservices', 'Leadership', 'Strategy']
                }
            ]
        },
        'ai-researcher': {
            title: 'AI Researcher Career Roadmap',
            steps: [
                {
                    phase: 'Foundation (0-1 year)',
                    title: 'Mathematical Foundation',
                    description: 'Build strong mathematical and theoretical understanding',
                    skills: ['Linear Algebra', 'Calculus', 'Probability', 'Statistics']
                },
                {
                    phase: 'Intermediate (1-2 years)',
                    title: 'Research Methods & Deep Learning',
                    description: 'Learn research methodologies and advanced AI concepts',
                    skills: ['Research Methods', 'Deep Learning', 'PyTorch', 'Academic Writing']
                },
                {
                    phase: 'Advanced (2-4 years)',
                    title: 'Specialization & Publications',
                    description: 'Choose research focus area and start publishing',
                    skills: ['Specialized Domain', 'Paper Writing', 'Peer Review', 'Conferences']
                },
                {
                    phase: 'Expert (4+ years)',
                    title: 'Research Leadership',
                    description: 'Lead research teams and major research initiatives',
                    skills: ['Grant Writing', 'Team Leadership', 'Collaboration', 'Innovation']
                }
            ]
        }
    };
    
    const roadmap = roadmaps[careerType] || roadmaps['data-scientist'];
    
    roadmapTitle.textContent = roadmap.title;
    roadmapContent.innerHTML = `
        <div class="roadmap-timeline">
            ${roadmap.steps.map(step => `
                <div class="roadmap-step">
                    <div class="step-phase">${step.phase}</div>
                    <h4 class="step-title">${step.title}</h4>
                    <p class="step-description">${step.description}</p>
                    <div class="step-skills">
                        ${step.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    roadmapContainer.style.display = 'block';
    roadmapContainer.scrollIntoView({ behavior: 'smooth' });
}

function closeRoadmap() {
    document.getElementById('roadmapContainer').style.display = 'none';
}

// Quiz Functions
function startQuiz() {
    if (!quizData || !quizData.questions || quizData.questions.length === 0) {
        showNotification('Quiz data not available', 'error');
        return;
    }
    
    currentQuestion = 0;
    answers = [];
    quizActive = true;
    
    document.getElementById('quizStart').style.display = 'none';
    document.getElementById('quizContent').style.display = 'block';
    
    showQuestion();
}

function showQuestion() {
    if (!quizData.questions[currentQuestion]) {
        showNotification('Question data not available', 'error');
        return;
    }
    
    const question = quizData.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / quizData.questions.length) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Question ${currentQuestion + 1} of ${quizData.questions.length}`;
    
    const questionHTML = `
        <h3 class="question-text">${question.question}</h3>
        <div class="question-options">
            ${question.options.map((option, index) => `
                <div class="option" onclick="selectOption(${index})">
                    <input type="radio" name="question${currentQuestion}" value="${index}" id="option${index}">
                    <div class="option-text">${option.text}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    document.getElementById('quizQuestion').innerHTML = questionHTML;
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    document.getElementById('nextBtn').disabled = true;
    document.getElementById('nextBtn').textContent = currentQuestion === quizData.questions.length - 1 ? 'Finish' : 'Next';
}

function selectOption(optionIndex) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    
    // Select current option
    const selectedOption = document.querySelectorAll('.option')[optionIndex];
    selectedOption.classList.add('selected');
    selectedOption.querySelector('input').checked = true;
    
    // Store answer
    answers[currentQuestion] = optionIndex;
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    if (answers[currentQuestion] === undefined) {
        showNotification('Please select an answer', 'warning');
        return;
    }
    
    if (currentQuestion < quizData.questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
        
        // Restore previous selection if it exists
        if (answers[currentQuestion] !== undefined) {
            const option = document.querySelectorAll('.option')[answers[currentQuestion]];
            option.classList.add('selected');
            option.querySelector('input').checked = true;
            document.getElementById('nextBtn').disabled = false;
        }
    }
}

function finishQuiz() {
    const results = calculateQuizResults();
    showQuizResults(results);
    
    // Save results to user progress
    if (currentUser) {
        currentUser.progress.quizCompleted = true;
        currentUser.progress.careerRecommendation = results;
        saveUserProgress();
    }
}

function calculateQuizResults() {
    const scores = {
        data_scientist: 0,
        ml_engineer: 0,
        ai_researcher: 0,
        product_manager: 0,
        consultant: 0
    };
    
    // Calculate scores based on answers
    answers.forEach((answerIndex, questionIndex) => {
        const question = quizData.questions[questionIndex];
        const selectedOption = question.options[answerIndex];
        
        // Add points for each career based on the selected option
        Object.keys(selectedOption.points).forEach(career => {
            scores[career] += selectedOption.points[career];
        });
    });
    
    // Find the career with the highest score
    const topCareer = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    const careerInfo = quizData.careers[topCareer];
    
    return {
        topCareer,
        careerInfo,
        scores,
        totalQuestions: quizData.questions.length
    };
}

function showQuizResults(results) {
    document.getElementById('quizContent').style.display = 'none';
    const resultsDiv = document.getElementById('quizResults');
    
    const resultsHTML = `
        <div class="result-header">
            <h2 class="result-title">Your AI Career Match</h2>
            <h3 class="result-career">${results.careerInfo.title}</h3>
            <p class="result-description">${results.careerInfo.description}</p>
        </div>
        
        <div class="result-details">
            <div class="result-card">
                <h4>Key Skills</h4>
                <ul>
                    ${results.careerInfo.skills.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>
            <div class="result-card">
                <h4>Industries</h4>
                <ul>
                    ${results.careerInfo.industries.map(industry => `<li>${industry}</li>`).join('')}
                </ul>
            </div>
            <div class="result-card">
                <h4>Career Outlook</h4>
                <ul>
                    <li>Salary: ${results.careerInfo.salary}</li>
                    <li>Growth: ${results.careerInfo.growth}</li>
                </ul>
            </div>
        </div>
        
        <div class="result-actions">
            <button class="btn btn-primary" onclick="showRoadmap('${results.topCareer.replace('_', '-')}')">
                <i class="fas fa-map"></i>
                View Roadmap
            </button>
            <button class="btn btn-secondary" onclick="scrollToSection('resources')">
                <i class="fas fa-book"></i>
                Learning Resources
            </button>
            <button class="btn btn-secondary" onclick="restartQuiz()">
                <i class="fas fa-redo"></i>
                Retake Quiz
            </button>
        </div>
    `;
    
    resultsDiv.innerHTML = resultsHTML;
    resultsDiv.style.display = 'block';
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

function restartQuiz() {
    currentQuestion = 0;
    answers = [];
    quizActive = false;
    
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('quizStart').style.display = 'block';
    
    document.getElementById('quizStart').scrollIntoView({ behavior: 'smooth' });
}

// Carousel Functions
function initializeCarousel() {
    // Auto-rotate success stories every 5 seconds
    setInterval(() => {
        currentStory = (currentStory + 1) % 3;
        showStory(currentStory);
    }, 5000);
}

function showStory(index) {
    currentStory = index;
    
    // Hide all stories
    document.querySelectorAll('.success-card').forEach(card => card.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    
    // Show selected story
    document.querySelectorAll('.success-card')[index].classList.add('active');
    document.querySelectorAll('.dot')[index].classList.add('active');
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Dashboard Functions
function showDashboard() {
    if (!currentUser) {
        showNotification('Please login to view dashboard', 'warning');
        return;
    }
    
    const dashboardContent = document.getElementById('dashboardContent');
    
    const dashboardHTML = `
        <div class="dashboard-header">
            <h3>Welcome back, ${currentUser.name}!</h3>
            <p>Here's your learning progress and recommendations</p>
        </div>
        
        <div class="dashboard-grid">
            <div class="dashboard-card">
                <h3>Quiz Status</h3>
                <span class="stat-number">${currentUser.progress.quizCompleted ? '✓' : '○'}</span>
                <p>${currentUser.progress.quizCompleted ? 'Completed' : 'Not Started'}</p>
            </div>
            <div class="dashboard-card">
                <h3>Career Match</h3>
                <span class="stat-number">${currentUser.progress.careerRecommendation ? '✓' : '○'}</span>
                <p>${currentUser.progress.careerRecommendation ? currentUser.progress.careerRecommendation.careerInfo.title : 'Take Quiz First'}</p>
            </div>
            <div class="dashboard-card">
                <h3>Member Since</h3>
                <span class="stat-number">${new Date(currentUser.joinDate).getFullYear()}</span>
                <p>${new Date(currentUser.joinDate).toLocaleDateString()}</p>
            </div>
            <div class="dashboard-card">
                <h3>Progress</h3>
                <span class="stat-number">${currentUser.progress.coursesStarted.length}</span>
                <p>Courses Started</p>
            </div>
        </div>
        
        <div style="margin-top: 2rem;">
            ${!currentUser.progress.quizCompleted ? `
                <button class="btn btn-primary" onclick="closeModal('dashboardModal'); scrollToSection('quiz');">
                    <i class="fas fa-play"></i>
                    Take Career Quiz
                </button>
            ` : `
                <button class="btn btn-primary" onclick="closeModal('dashboardModal'); showRoadmap('${currentUser.progress.careerRecommendation.topCareer.replace('_', '-')}');">
                    <i class="fas fa-map"></i>
                    View Your Roadmap
                </button>
            `}
        </div>
    `;
    
    dashboardContent.innerHTML = dashboardHTML;
    openModal('dashboardModal');
}

// Form Functions
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Simulate subscription
    showNotification('Successfully subscribed to newsletter!', 'success');
    event.target.reset();
}

function submitContact(event) {
    event.preventDefault();
    
    // Simulate form submission
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    event.target.reset();
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--error)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideInFromRight 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 400px;
    `;
    
    // Add notification to page
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutToRight 0.3s ease forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add CSS for notifications
const notificationStyles = `
    @keyframes slideInFromRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutToRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        const modalId = event.target.id;
        closeModal(modalId);
    }
});