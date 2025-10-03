// Comprehensive quiz data with 50 questions
const quizData = {
    questions: [
        {
            id: 1,
            category: "technical_skills",
            question: "How comfortable are you with programming?",
            options: [
                { text: "I'm a complete beginner", points: { data_scientist: 2, ml_engineer: 1, ai_researcher: 1, product_manager: 4, consultant: 3 } },
                { text: "I have basic knowledge", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 2, product_manager: 4, consultant: 3 } },
                { text: "I'm intermediate", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 3, consultant: 2 } },
                { text: "I'm advanced", points: { data_scientist: 5, ml_engineer: 5, ai_researcher: 4, product_manager: 2, consultant: 1 } }
            ]
        },
        {
            id: 2,
            category: "mathematics",
            question: "How do you feel about statistics and mathematics?",
            options: [
                { text: "I avoid them completely", points: { data_scientist: 1, ml_engineer: 1, ai_researcher: 0, product_manager: 4, consultant: 3 } },
                { text: "I understand basics", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 2, product_manager: 3, consultant: 3 } },
                { text: "I enjoy working with data", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "I love complex mathematical problems", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 5, product_manager: 1, consultant: 1 } }
            ]
        },
        {
            id: 3,
            category: "work_environment",
            question: "What type of work environment do you prefer?",
            options: [
                { text: "Corporate/Business settings", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 1, product_manager: 5, consultant: 5 } },
                { text: "Research labs/Academic", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } },
                { text: "Tech startups", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 2, product_manager: 4, consultant: 3 } },
                { text: "Remote/Flexible", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 3, consultant: 4 } }
            ]
        },
        {
            id: 4,
            category: "problem_solving",
            question: "Which type of problems excite you most?",
            options: [
                { text: "Business strategy and optimization", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 1, product_manager: 5, consultant: 5 } },
                { text: "Technical implementation challenges", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "Theoretical and research questions", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } },
                { text: "Data patterns and insights", points: { data_scientist: 5, ml_engineer: 3, ai_researcher: 3, product_manager: 3, consultant: 3 } }
            ]
        },
        {
            id: 5,
            category: "communication",
            question: "How do you prefer to communicate your work?",
            options: [
                { text: "Written reports and documentation", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 3, consultant: 4 } },
                { text: "Presentations to stakeholders", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 2, product_manager: 5, consultant: 5 } },
                { text: "Code and technical demos", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "Research papers and publications", points: { data_scientist: 2, ml_engineer: 1, ai_researcher: 5, product_manager: 1, consultant: 2 } }
            ]
        },
        {
            id: 6,
            category: "learning_style",
            question: "How do you prefer to learn new concepts?",
            options: [
                { text: "Hands-on practice and experimentation", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "Reading research papers and books", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Online courses and tutorials", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Mentorship and collaborative learning", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 5, consultant: 5 } }
            ]
        },
        {
            id: 7,
            category: "industry_interest",
            question: "Which industry applications of AI interest you most?",
            options: [
                { text: "Healthcare and medicine", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 4, consultant: 4 } },
                { text: "Finance and trading", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 5 } },
                { text: "Technology and software", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 5, consultant: 3 } },
                { text: "Research and academia", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } }
            ]
        },
        {
            id: 8,
            category: "team_work",
            question: "What role do you typically take in team projects?",
            options: [
                { text: "Leader and coordinator", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 5 } },
                { text: "Technical specialist", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "Researcher and analyst", points: { data_scientist: 5, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Bridge between technical and business", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 4 } }
            ]
        },
        {
            id: 9,
            category: "career_goals",
            question: "What are your long-term career aspirations?",
            options: [
                { text: "Leading a technology company", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 1, product_manager: 5, consultant: 4 } },
                { text: "Becoming a recognized researcher", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } },
                { text: "Building innovative AI products", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 4, consultant: 3 } },
                { text: "Consulting and advising organizations", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 2, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 10,
            category: "technical_depth",
            question: "How deep do you want to go technically?",
            options: [
                { text: "I prefer high-level strategic thinking", points: { data_scientist: 2, ml_engineer: 1, ai_researcher: 1, product_manager: 5, consultant: 5 } },
                { text: "Moderate technical depth with business understanding", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Deep technical implementation", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "Cutting-edge research and theory", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 5, product_manager: 1, consultant: 1 } }
            ]
        },
        {
            id: 11,
            category: "data_comfort",
            question: "How comfortable are you working with large datasets?",
            options: [
                { text: "I prefer working with summaries and reports", points: { data_scientist: 1, ml_engineer: 2, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "I'm comfortable with structured data", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 3, consultant: 3 } },
                { text: "I enjoy cleaning and exploring messy data", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "I love finding patterns in complex datasets", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 4, product_manager: 2, consultant: 2 } }
            ]
        },
        {
            id: 12,
            category: "innovation",
            question: "What type of innovation appeals to you?",
            options: [
                { text: "Improving existing business processes", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 5 } },
                { text: "Creating new algorithms and methods", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Building user-facing AI applications", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 2, product_manager: 5, consultant: 3 } },
                { text: "Publishing groundbreaking research", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } }
            ]
        },
        {
            id: 13,
            category: "risk_tolerance",
            question: "How do you handle uncertainty and risk?",
            options: [
                { text: "I prefer stable, predictable outcomes", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 3, consultant: 4 } },
                { text: "I'm comfortable with calculated risks", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "I thrive on uncertainty and exploration", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 5, product_manager: 4, consultant: 3 } },
                { text: "I prefer to minimize risk through analysis", points: { data_scientist: 5, ml_engineer: 3, ai_researcher: 3, product_manager: 3, consultant: 4 } }
            ]
        },
        {
            id: 14,
            category: "time_horizon",
            question: "What time horizon do you prefer for seeing results?",
            options: [
                { text: "Immediate to short-term (days to months)", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 1, product_manager: 4, consultant: 5 } },
                { text: "Medium-term (months to a year)", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 2, product_manager: 5, consultant: 4 } },
                { text: "Long-term (1-3 years)", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Very long-term (3+ years)", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 2 } }
            ]
        },
        {
            id: 15,
            category: "tools_preference",
            question: "Which tools do you find most interesting?",
            options: [
                { text: "Business intelligence and visualization tools", points: { data_scientist: 4, ml_engineer: 2, ai_researcher: 2, product_manager: 4, consultant: 5 } },
                { text: "Programming frameworks and libraries", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "Statistical analysis software", points: { data_scientist: 5, ml_engineer: 3, ai_researcher: 4, product_manager: 2, consultant: 3 } },
                { text: "Research and simulation tools", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 5, product_manager: 1, consultant: 2 } }
            ]
        },
        {
            id: 16,
            category: "motivation",
            question: "What motivates you most in your work?",
            options: [
                { text: "Solving practical business problems", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 5 } },
                { text: "Creating something new and innovative", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 4, product_manager: 4, consultant: 3 } },
                { text: "Advancing human knowledge", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Making data-driven decisions", points: { data_scientist: 5, ml_engineer: 3, ai_researcher: 3, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 17,
            category: "collaboration",
            question: "How do you prefer to collaborate?",
            options: [
                { text: "Cross-functional teams with diverse skills", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 5, consultant: 5 } },
                { text: "Technical teams with similar expertise", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "Academic collaborations and peer review", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } },
                { text: "Client-facing collaborative projects", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 18,
            category: "education",
            question: "What's your educational background preference for growth?",
            options: [
                { text: "Business and management courses", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 1, product_manager: 5, consultant: 5 } },
                { text: "Technical certifications and bootcamps", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 2, product_manager: 3, consultant: 3 } },
                { text: "Advanced degrees and research", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Interdisciplinary studies", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 19,
            category: "impact_scale",
            question: "What scale of impact do you want to have?",
            options: [
                { text: "Individual and small team level", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 2, consultant: 3 } },
                { text: "Organizational and company level", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 5 } },
                { text: "Industry and sector level", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 4, product_manager: 4, consultant: 4 } },
                { text: "Global and societal level", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 5, product_manager: 3, consultant: 3 } }
            ]
        },
        {
            id: 20,
            category: "work_style",
            question: "What work style suits you best?",
            options: [
                { text: "Structured with clear processes", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Agile and iterative", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 5, consultant: 4 } },
                { text: "Exploratory and research-oriented", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Project-based with variety", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 21,
            category: "technical_skills",
            question: "Which programming languages interest you most?",
            options: [
                { text: "Python for data analysis and ML", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "R for statistical computing", points: { data_scientist: 5, ml_engineer: 2, ai_researcher: 4, product_manager: 1, consultant: 2 } },
                { text: "Java/C++ for performance", points: { data_scientist: 2, ml_engineer: 5, ai_researcher: 3, product_manager: 1, consultant: 1 } },
                { text: "SQL for database management", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 3, consultant: 3 } }
            ]
        },
        {
            id: 22,
            category: "domain_knowledge",
            question: "Which domain expertise appeals to you?",
            options: [
                { text: "Business operations and strategy", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 1, product_manager: 5, consultant: 5 } },
                { text: "Computer science and algorithms", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Statistics and experimental design", points: { data_scientist: 5, ml_engineer: 3, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "User experience and product design", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 3 } }
            ]
        },
        {
            id: 23,
            category: "project_type",
            question: "What type of projects excite you most?",
            options: [
                { text: "Predictive modeling and forecasting", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 3, product_manager: 3, consultant: 4 } },
                { text: "Building scalable AI systems", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 3, consultant: 2 } },
                { text: "Experimental research and prototyping", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Product development and launch", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 4 } }
            ]
        },
        {
            id: 24,
            category: "feedback_preference",
            question: "How do you prefer to receive feedback?",
            options: [
                { text: "Regular performance reviews", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Continuous peer review", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Academic peer review and citations", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } },
                { text: "Client satisfaction and results", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 25,
            category: "learning_pace",
            question: "What learning pace do you prefer?",
            options: [
                { text: "Fast-paced with immediate application", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Steady with thorough understanding", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Deep dive with extensive research", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Just-in-time learning as needed", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 26,
            category: "creativity",
            question: "How important is creativity in your work?",
            options: [
                { text: "I prefer following established methods", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 3, consultant: 4 } },
                { text: "I like some creative freedom within structure", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Creativity is essential for innovation", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 5, product_manager: 5, consultant: 3 } },
                { text: "I thrive on creative problem-solving", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 5, product_manager: 4, consultant: 3 } }
            ]
        },
        {
            id: 27,
            category: "decision_making",
            question: "How do you approach decision-making?",
            options: [
                { text: "Data-driven with thorough analysis", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 4 } },
                { text: "Quick decisions based on experience", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 5 } },
                { text: "Hypothesis-driven experimentation", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 5, product_manager: 3, consultant: 3 } },
                { text: "Collaborative consensus building", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 5, consultant: 4 } }
            ]
        },
        {
            id: 28,
            category: "technology_adoption",
            question: "How do you approach new technologies?",
            options: [
                { text: "Early adopter and experimenter", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 5, product_manager: 3, consultant: 3 } },
                { text: "Wait for proven stability", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Evaluate based on specific needs", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Follow industry standards", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 29,
            category: "work_independence",
            question: "How independent do you prefer to work?",
            options: [
                { text: "Highly independent with minimal oversight", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Independent with regular check-ins", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 4 } },
                { text: "Collaborative with shared responsibilities", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 5, consultant: 4 } },
                { text: "Structured with clear guidance", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 30,
            category: "presentation_skills",
            question: "How comfortable are you with presentations?",
            options: [
                { text: "I avoid public speaking when possible", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 3, product_manager: 1, consultant: 1 } },
                { text: "I'm comfortable with small groups", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "I enjoy presenting to stakeholders", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 3, product_manager: 5, consultant: 5 } },
                { text: "I love public speaking and conferences", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 4, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 31,
            category: "ethics_focus",
            question: "How important is AI ethics in your work?",
            options: [
                { text: "Not a primary concern", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 2, product_manager: 2, consultant: 2 } },
                { text: "Important to consider", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Very important in all decisions", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 5, consultant: 4 } },
                { text: "Central to everything I do", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 32,
            category: "debugging_preference",
            question: "How do you approach debugging and troubleshooting?",
            options: [
                { text: "Systematic step-by-step analysis", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 2, consultant: 3 } },
                { text: "Quick experimentation and iteration", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "Theoretical analysis first", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Collaborative problem-solving", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 33,
            category: "documentation",
            question: "How do you feel about documentation?",
            options: [
                { text: "I avoid it when possible", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 2, product_manager: 1, consultant: 2 } },
                { text: "I do it when required", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "I find it important for collaboration", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 4, consultant: 4 } },
                { text: "I love detailed documentation", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 3, consultant: 4 } }
            ]
        },
        {
            id: 34,
            category: "continuous_learning",
            question: "How do you stay updated with AI advances?",
            options: [
                { text: "Online courses and certifications", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Research papers and journals", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Industry conferences and networking", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 4, product_manager: 5, consultant: 5 } },
                { text: "Hands-on projects and experimentation", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 4, product_manager: 3, consultant: 2 } }
            ]
        },
        {
            id: 35,
            category: "visualization",
            question: "How important is data visualization in your work?",
            options: [
                { text: "Not very important", points: { data_scientist: 2, ml_engineer: 4, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "Useful for personal analysis", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Essential for communicating insights", points: { data_scientist: 5, ml_engineer: 3, ai_researcher: 3, product_manager: 4, consultant: 5 } },
                { text: "Critical for all stakeholder interactions", points: { data_scientist: 4, ml_engineer: 2, ai_researcher: 2, product_manager: 5, consultant: 5 } }
            ]
        },
        {
            id: 36,
            category: "automation",
            question: "How do you view automation in workflows?",
            options: [
                { text: "I prefer manual control", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 3, product_manager: 2, consultant: 3 } },
                { text: "Automation for repetitive tasks", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Extensive automation and optimization", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "Balance between automation and flexibility", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 37,
            category: "specialization",
            question: "Do you prefer to specialize or generalize?",
            options: [
                { text: "Deep specialization in one area", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 5, product_manager: 2, consultant: 2 } },
                { text: "Moderate specialization with some breadth", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Broad generalist with multiple skills", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "T-shaped: deep in one, broad in many", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 5, consultant: 5 } }
            ]
        },
        {
            id: 38,
            category: "performance_metrics",
            question: "How do you prefer your performance to be measured?",
            options: [
                { text: "Technical accuracy and precision", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "Business impact and ROI", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 5 } },
                { text: "Research contributions and publications", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } },
                { text: "Project completion and deadlines", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 39,
            category: "client_interaction",
            question: "How much client interaction do you prefer?",
            options: [
                { text: "Minimal - I prefer working behind the scenes", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 1, consultant: 1 } },
                { text: "Some interaction through project updates", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "Regular collaboration and feedback", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Extensive client relationship management", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 1, product_manager: 5, consultant: 5 } }
            ]
        },
        {
            id: 40,
            category: "change_management",
            question: "How do you handle changing requirements?",
            options: [
                { text: "I prefer stable, well-defined requirements", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 4, product_manager: 2, consultant: 2 } },
                { text: "I can adapt but prefer advance notice", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "I'm comfortable with iterative changes", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 3, product_manager: 5, consultant: 4 } },
                { text: "I thrive in dynamic, changing environments", points: { data_scientist: 2, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 5 } }
            ]
        },
        {
            id: 41,
            category: "validation",
            question: "How do you validate your work?",
            options: [
                { text: "Statistical testing and validation", points: { data_scientist: 5, ml_engineer: 4, ai_researcher: 4, product_manager: 2, consultant: 3 } },
                { text: "Peer review and code review", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Business metrics and user feedback", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 5 } },
                { text: "Academic peer review and publication", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 5, product_manager: 1, consultant: 2 } }
            ]
        },
        {
            id: 42,
            category: "scalability",
            question: "How important is scalability in your work?",
            options: [
                { text: "Not a major concern", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 3, product_manager: 2, consultant: 3 } },
                { text: "Important for future growth", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 4, consultant: 4 } },
                { text: "Critical from the beginning", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 2, product_manager: 5, consultant: 3 } },
                { text: "I focus on proof of concept first", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 3, consultant: 4 } }
            ]
        },
        {
            id: 43,
            category: "mentorship",
            question: "How do you view mentorship?",
            options: [
                { text: "I prefer to work independently", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "I value receiving mentorship", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "I enjoy providing mentorship", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 4, product_manager: 4, consultant: 5 } },
                { text: "I see it as essential for growth", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 4, product_manager: 5, consultant: 4 } }
            ]
        },
        {
            id: 44,
            category: "deployment",
            question: "How involved do you want to be in deployment?",
            options: [
                { text: "I prefer to hand off to others", points: { data_scientist: 4, ml_engineer: 2, ai_researcher: 4, product_manager: 3, consultant: 4 } },
                { text: "I want to oversee the process", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 4, consultant: 3 } },
                { text: "I want hands-on deployment experience", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 2, product_manager: 3, consultant: 2 } },
                { text: "End-to-end ownership including deployment", points: { data_scientist: 2, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 3 } }
            ]
        },
        {
            id: 45,
            category: "competitive_analysis",
            question: "How important is competitive analysis?",
            options: [
                { text: "Not important - I focus on our work", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 3, product_manager: 1, consultant: 2 } },
                { text: "Useful for context", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Important for strategic decisions", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 5, consultant: 5 } },
                { text: "Critical for staying ahead", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 4, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 46,
            category: "experimentation",
            question: "What's your approach to experimentation?",
            options: [
                { text: "Careful, controlled experiments", points: { data_scientist: 4, ml_engineer: 3, ai_researcher: 5, product_manager: 3, consultant: 3 } },
                { text: "Rapid prototyping and testing", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 4, consultant: 3 } },
                { text: "A/B testing with users", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 4 } },
                { text: "Theoretical modeling first", points: { data_scientist: 3, ml_engineer: 2, ai_researcher: 5, product_manager: 2, consultant: 2 } }
            ]
        },
        {
            id: 47,
            category: "budget_awareness",
            question: "How important is budget awareness in your work?",
            options: [
                { text: "Not my concern", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 4, product_manager: 1, consultant: 2 } },
                { text: "I consider costs when relevant", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "Important for project decisions", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "Critical for all recommendations", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 1, product_manager: 5, consultant: 5 } }
            ]
        },
        {
            id: 48,
            category: "quality_assurance",
            question: "What's your approach to quality assurance?",
            options: [
                { text: "Extensive testing and validation", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 4, product_manager: 3, consultant: 3 } },
                { text: "Automated testing and monitoring", points: { data_scientist: 3, ml_engineer: 5, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "Peer review and collaboration", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 4, consultant: 4 } },
                { text: "User acceptance testing", points: { data_scientist: 2, ml_engineer: 3, ai_researcher: 2, product_manager: 5, consultant: 4 } }
            ]
        },
        {
            id: 49,
            category: "future_trends",
            question: "How do you stay ahead of future AI trends?",
            options: [
                { text: "Following research publications", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 5, product_manager: 2, consultant: 3 } },
                { text: "Industry reports and analysis", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 5, consultant: 5 } },
                { text: "Hands-on experimentation", points: { data_scientist: 4, ml_engineer: 5, ai_researcher: 4, product_manager: 3, consultant: 2 } },
                { text: "Networking and conferences", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 4, product_manager: 4, consultant: 4 } }
            ]
        },
        {
            id: 50,
            category: "legacy_systems",
            question: "How comfortable are you working with legacy systems?",
            options: [
                { text: "I avoid them when possible", points: { data_scientist: 2, ml_engineer: 2, ai_researcher: 3, product_manager: 2, consultant: 2 } },
                { text: "I can work with them if needed", points: { data_scientist: 3, ml_engineer: 3, ai_researcher: 3, product_manager: 3, consultant: 3 } },
                { text: "I'm comfortable integrating with them", points: { data_scientist: 4, ml_engineer: 4, ai_researcher: 2, product_manager: 4, consultant: 4 } },
                { text: "I specialize in modernizing them", points: { data_scientist: 3, ml_engineer: 4, ai_researcher: 2, product_manager: 3, consultant: 5 } }
            ]
        }
    ],

    careers: {
        data_scientist: {
            title: "Data Scientist",
            description: "Analyze complex data to extract business insights and build predictive models",
            skills: ["Python/R", "Statistics", "Machine Learning", "Data Visualization", "SQL"],
            industries: ["Tech", "Finance", "Healthcare", "E-commerce", "Consulting"],
            salary: "$95,000 - $165,000",
            growth: "22% (Much faster than average)"
        },
        ml_engineer: {
            title: "Machine Learning Engineer", 
            description: "Design and implement scalable machine learning systems and infrastructure",
            skills: ["Python", "TensorFlow/PyTorch", "System Design", "MLOps", "Cloud Platforms"],
            industries: ["Tech", "Automotive", "Finance", "Healthcare", "Robotics"],
            salary: "$110,000 - $180,000",
            growth: "21% (Much faster than average)"
        },
        ai_researcher: {
            title: "AI Researcher",
            description: "Conduct cutting-edge research to advance the field of artificial intelligence",
            skills: ["Advanced Mathematics", "Deep Learning", "Research Methods", "Python", "Academic Writing"],
            industries: ["Academia", "Research Labs", "Tech Giants", "Government", "Think Tanks"],
            salary: "$120,000 - $200,000",
            growth: "15% (Much faster than average)"
        },
        product_manager: {
            title: "AI Product Manager",
            description: "Lead the development and strategy of AI-powered products and features",
            skills: ["Product Strategy", "AI/ML Basics", "User Research", "Data Analysis", "Leadership"],
            industries: ["Tech", "Finance", "Healthcare", "E-commerce", "SaaS"],
            salary: "$130,000 - $220,000",
            growth: "19% (Much faster than average)"
        },
        consultant: {
            title: "AI Consultant",
            description: "Advise organizations on AI strategy, implementation, and transformation",
            skills: ["Business Strategy", "AI/ML Knowledge", "Communication", "Project Management", "Industry Expertise"],
            industries: ["Consulting", "Professional Services", "Various Industries", "Government", "Non-profits"],
            salary: "$100,000 - $200,000",
            growth: "11% (Much faster than average)"
        }
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}