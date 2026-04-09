"""Portfolio data for Saravanan."""

PROFILE = {
    "name": "Saravanan",
    "initials": "SK",
    "title": "Full-Stack Developer & AI Engineer",
    "tagline": "Building intelligent systems that solve real business problems",
    "bio": [
        "I architect and ship production-grade AI platforms at Matrimony.com, turning complex business requirements into polished, scalable solutions.",
        "From NLP-powered analytics engines that translate plain English into SQL across distributed databases, to AI interview systems conducting voice conversations in 9 Indian languages, I build tools that people actually use every day.",
        "My work sits at the intersection of full-stack engineering and applied AI, where clean backend architecture meets the cutting edge of large language models.",
    ],
    "location": "India",
    "email": "saravanan.dev@outlook.com",
    "social": {
        "github": "https://github.com/saravanan",
        "linkedin": "https://linkedin.com/in/saravanan",
    },
    "resume_url": "/static/resume.pdf",
}

PROJECTS = [
    {
        "id": "nlp-analytics-platform",
        "title": "NLP Analytics Platform",
        "subtitle": "Enterprise Natural Language to SQL Engine",
        "tags": ["AI Engineering", "Full-Stack", "Data Platform"],
        "year": "2025 - Present",
        "description": "An enterprise-grade conversational analytics platform that lets business users query distributed databases using natural language. Supports Vertica, Hive, and MySQL with multi-LLM orchestration across Gemini, Grok, and Ollama.",
        "long_description": [
            "Built a production NLP-to-SQL engine serving business teams across Matrimony.com. Users ask questions in plain English and receive accurate SQL results from petabyte-scale databases.",
            "Engineered multi-LLM provider support with automatic failover between Gemini, Grok, and local Ollama models. Implemented intelligent prompt caching that reduced API costs by 60%.",
            "Integrated with Tableau for visualization, Slack for notifications, and LDAP for enterprise authentication. The system handles payment tracking, incentive calculations, and real-time call analytics.",
        ],
        "tech": ["Python", "Flask", "FastAPI", "Vertica", "Hive", "MySQL", "Gemini AI", "Grok", "Tableau API", "Slack SDK", "LDAP"],
        "metrics": [
            {"label": "Lines of Code", "value": "23,000+"},
            {"label": "Daily Active Users", "value": "50+"},
            {"label": "Databases Connected", "value": "3"},
            {"label": "LLM Providers", "value": "3"},
        ],
        "color": "#00d4aa",
        "featured": True,
    },
    {
        "id": "ai-interview-system",
        "title": "AI Interview System",
        "subtitle": "Voice-Powered HR Interview Platform",
        "tags": ["AI/ML", "Full-Stack", "Voice Tech"],
        "year": "2025 - Present",
        "description": "A full-stack AI interview platform that conducts real-time voice interviews in 9 Indian languages, evaluates candidate responses using Gemini, and includes proctoring with YOLOv8 object detection.",
        "long_description": [
            "Designed and built an end-to-end AI interview platform for Matrimony.com's hiring pipeline. The system handles everything from resume parsing and ATS scoring to conducting live voice interviews.",
            "Implemented real-time voice communication via WebSockets with Google Cloud Speech-to-Text and Text-to-Speech, supporting Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Gujarati, Marathi, and English.",
            "Built a competency-based evaluation framework with BEI rubrics where Gemini evaluates candidate answers against predefined scoring criteria. Integrated YOLOv8 for real-time proctoring to detect unauthorized assistance.",
        ],
        "tech": ["FastAPI", "React", "WebSockets", "Gemini AI", "Google Cloud TTS/STT", "YOLOv8", "MySQL", "TailwindCSS", "LDAP"],
        "metrics": [
            {"label": "Languages Supported", "value": "9"},
            {"label": "Production Server", "value": "9,300+ LOC"},
            {"label": "Competency Rubrics", "value": "50+"},
            {"label": "Interview Types", "value": "4"},
        ],
        "color": "#7b61ff",
        "featured": True,
    },
    {
        "id": "pri-ill-email-service",
        "title": "PRI/ILL Email Service",
        "subtitle": "Automated Telecom Complaint System",
        "tags": ["Backend", "Automation", "DevOps"],
        "year": "2025",
        "description": "An automated incident response system that detects telecom service outages via PagerDuty webhooks, identifies affected vendors from a MySQL database, and dispatches complaint emails with zero manual intervention.",
        "long_description": [
            "Built a production complaint automation system that integrates with PagerDuty monitoring. When a telecom service goes down, the system automatically identifies the vendor, retrieves contact details, and sends structured complaint emails.",
            "Implemented JWT authentication with both cookie-based dashboard access and Bearer token API access. Added rate limiting, duplicate email suppression, and comprehensive security headers.",
            "Created a full admin dashboard with service CRUD, Excel import, SMTP configuration, email template editor with live preview, complaint log viewer with filtering, and incident statistics with daily breakdowns.",
        ],
        "tech": ["Flask", "aiomysql", "JWT", "SMTP", "PagerDuty", "Jinja2", "JavaScript"],
        "metrics": [
            {"label": "Response Time", "value": "< 3s"},
            {"label": "Dashboard Pages", "value": "6"},
            {"label": "Auth Methods", "value": "2"},
            {"label": "Uptime", "value": "99.9%"},
        ],
        "color": "#ff6b6b",
        "featured": True,
    },
    {
        "id": "cbs-abuse-detection",
        "title": "CBS Abuse Detection",
        "subtitle": "AI Content Moderation Pipeline",
        "tags": ["AI/ML", "Data Pipeline", "NLP"],
        "year": "2025",
        "description": "A batch processing pipeline that analyzes customer service conversations for abusive content using Google Gemini, classifying messages into severity tiers with profanity, threat, and insult detection.",
        "long_description": [
            "Developed an abusive content detection system powered by Google Gemini API that processes CSV exports of customer service conversations. The system classifies each message into Safe, Moderate Offensive, or Severe Offensive categories.",
            "Implemented multi-dimensional analysis detecting profanity, threats, and insults with confidence scoring. Built batch processing with intermediate saves and comprehensive logging for production reliability.",
            "Created detailed statistical reporting with category distribution, severity breakdowns, content flag summaries, and API usage tracking. The system processes thousands of messages with retry logic and rate limiting.",
        ],
        "tech": ["Python", "Gemini AI", "Pandas", "CSV Processing", "Logging"],
        "metrics": [
            {"label": "Severity Levels", "value": "5"},
            {"label": "Detection Categories", "value": "3"},
            {"label": "Content Flags", "value": "3"},
            {"label": "Processing", "value": "Batch"},
        ],
        "color": "#ffa726",
        "featured": False,
    },
    {
        "id": "sms-forwarder",
        "title": "OTP Forwarder",
        "subtitle": "Android SMS Forwarding Application",
        "tags": ["Mobile", "Android", "Java"],
        "year": "2025",
        "description": "A native Android application that intercepts incoming SMS messages and forwards them via email using SMTP. Supports OTP detection, multi-recipient forwarding, dark mode, and background service operation.",
        "long_description": [
            "Built a native Android app using Java that runs as a background service to intercept SMS messages via BroadcastReceiver. The app intelligently detects OTP-containing messages using keyword and pattern matching.",
            "Implemented foreground service for reliable background operation with proper notification channels. Added battery optimization bypass, boot receiver for auto-start, and configurable SMTP settings.",
            "Designed a clean Material Design UI with dark mode toggle, multi-recipient email support, test message functionality, and comprehensive settings management using SharedPreferences.",
        ],
        "tech": ["Java", "Android SDK", "JavaMail", "BroadcastReceiver", "Material Design"],
        "metrics": [
            {"label": "Platform", "value": "Android"},
            {"label": "Min SDK", "value": "24"},
            {"label": "Services", "value": "Foreground"},
            {"label": "Auth", "value": "SMTP"},
        ],
        "color": "#4ecdc4",
        "featured": False,
    },
]

SKILLS = {
    "languages": [
        {"name": "Python", "level": 92},
        {"name": "JavaScript", "level": 78},
        {"name": "SQL", "level": 88},
        {"name": "Java", "level": 65},
        {"name": "HTML/CSS", "level": 80},
    ],
    "frameworks": [
        {"name": "FastAPI", "level": 90},
        {"name": "Flask", "level": 88},
        {"name": "React", "level": 72},
        {"name": "Android SDK", "level": 60},
        {"name": "TailwindCSS", "level": 75},
    ],
    "ai_ml": [
        {"name": "Google Gemini", "level": 90},
        {"name": "Prompt Engineering", "level": 88},
        {"name": "NLP / NLU", "level": 82},
        {"name": "Multi-LLM Orchestration", "level": 80},
        {"name": "Computer Vision (YOLOv8)", "level": 55},
    ],
    "databases": [
        {"name": "MySQL", "level": 88},
        {"name": "Vertica", "level": 78},
        {"name": "Hive / Spark", "level": 70},
        {"name": "SQLite", "level": 82},
    ],
    "tools": [
        {"name": "Git", "level": 80},
        {"name": "Docker", "level": 55},
        {"name": "Google Cloud Platform", "level": 70},
        {"name": "Tableau API", "level": 68},
        {"name": "LDAP / JWT Auth", "level": 82},
        {"name": "WebSockets", "level": 75},
    ],
}

EXPERIENCE = [
    {
        "role": "Full-Stack Developer & AI Engineer",
        "company": "Matrimony.com",
        "period": "Present",
        "description": "Architecting and shipping production AI platforms including NLP-to-SQL engines, voice-based interview systems, and automated operations tools serving enterprise business teams.",
        "highlights": [
            "Built NLP analytics platform processing queries across Vertica, Hive, and MySQL",
            "Developed AI interview system supporting 9 Indian languages with real-time voice",
            "Created automated complaint system integrating PagerDuty with vendor email dispatch",
            "Engineered content moderation pipeline using Gemini AI for abuse detection",
        ],
    },
]
