'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, FileText, Check, ArrowRight, Search, 
  RefreshCw, ChevronDown, ChevronUp, Briefcase, 
  Mail, Trash2, Heart, ExternalLink, Calendar, 
  MapPin, DollarSign, BookOpen, HelpCircle, AlertCircle,
  User, Settings, Lock, Eye, EyeOff, Home as HomeIcon,
  Moon, Send, Sun
} from 'lucide-react';
import { useApp } from './context/AppContext';
import GradientButton from './components/GradientButton';

export default function Home() {
  const {
    activeTab,
    setActiveTab,
    userProfile,
    jobsList,
    setJobsList,
    authSession,
    setAuthSession,
    isAnalyzing,
    isGeneratingJobs,
    errorMsg,
    parseResumeText,
    generateCustomJobs,
    resetProfile,
    toggleSaveJob,
    updateJobApplicationStatus,
    login,
    logout
  } = useApp();

  // Site Loading & Booting Simulation states
  const [siteLoading, setSiteLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);

  useEffect(() => {
    // Step-by-step loading simulation for maximum visual impact
    const steps = [
      "BOOTING STUJO INTEGRATION PROTOCOLS...",
      "SYNCING CANADIAN JOB MARKET CHANNELS (INDEED, LINKEDIN)...",
      "ESTABLISHING SECURE ATS CORRELATION DATA NODES...",
      "READY."
    ];
    
    const interval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 700);

    const timer = setTimeout(() => {
      setSiteLoading(false);
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  // Custom Brutalist Cursor States
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  
  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    fetch('/api/market-pulse')
      .then(res => res.json())
      .then(data => {
        if (data.totalSyncedRoles) {
          setTotalSyncedRoles(data.totalSyncedRoles);
          setPlatformStatuses(data.platformStatuses);
        }
      })
      .catch(err => console.error('Error fetching market pulse:', err));
  }, []);

  // Stripe Checkout Session Success Handler
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    const plan = urlParams.get('plan');
    const portalSimulated = urlParams.get('portal_simulated');

    if (sessionId && plan && authSession) {
      const planName = plan === 'b2b' ? 'Employer Pro' : 'Student Premium';
      if (authSession.subscriptionPlan !== planName) {
        setAuthSession({ ...authSession, subscriptionPlan: planName });
        alert(`Successfully subscribed to ${planName}!`);
        // Clean up URL
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } else if (portalSimulated) {
      alert("Simulated Customer Portal: You can manage your billing here in the real Stripe implementation.");
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [authSession, setAuthSession]);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [hoveredTooltip, setHoveredTooltip] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    console.log('Newsletter subscription:', newsletterEmail);
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterSubmitted(false);
      setNewsletterEmail('');
    }, 3000);
  };

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 1024);
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setCursorVisible(true);
    const handleMouseLeave = () => setCursorVisible(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = target.closest('a, button, select, input, [role="button"], [onClick]') ||
                            (window.getComputedStyle(target).cursor === 'pointer');
      setIsHoveringInteractive(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseenter', handleMouseEnter);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    // Initial check to see if mouse is already on screen
    if (typeof window !== 'undefined') {
      setCursorVisible(true);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Home Page search input state
  const [homeSearchInput, setHomeSearchInput] = useState('');

  // Live Job Market Hub Sync States
  const [isSyncingHub, setIsSyncingHub] = useState(false);
  const [syncStep, setSyncStep] = useState(0);
  const [syncConsoleLogs, setSyncConsoleLogs] = useState([]);
  const [totalSyncedRoles, setTotalSyncedRoles] = useState(12480);
  const [selectedPlatformDetails, setSelectedPlatformDetails] = useState(null);
  const [platformStatuses, setPlatformStatuses] = useState({
    'Indeed CA': { connected: true, latency: '42ms', syncedCount: 4320, description: 'Direct Form Sync integration via secure web gateways.' },
    'LinkedIn': { connected: true, latency: '58ms', syncedCount: 3950, description: 'InMail Outbox automation engine with student query parsing.' },
    'Glassdoor': { connected: true, latency: '85ms', syncedCount: 2110, description: 'Interview logs and local salary benchmarks scraper.' },
    'Workday': { connected: true, latency: '120ms', syncedCount: 2100, description: 'ATS profile auto-fill API connector for quick submissions.' }
  });

  const triggerHubSync = () => {
    if (isSyncingHub) return;
    setIsSyncingHub(true);
    setSyncStep(0);
    setSyncConsoleLogs(["[info] Initiating full system sync..."]);

    const steps = [
      { text: "[sys] Pinging Indeed CA API... SUCCESS (latency 38ms)", delay: 600 },
      { text: "[sys] Scanning LinkedIn student job openings... FOUND new roles", delay: 1200 },
      { text: "[sys] Synchronizing Workday portal templates... LOADED templates", delay: 1800 },
      { text: "[sys] Caching Glassdoor local salary profiles... CACHED", delay: 2400 },
      { text: "[info] Re-indexing central match vectors...", delay: 3000 }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setSyncConsoleLogs(prev => [...prev, step.text]);
        setSyncStep(idx + 1);
      }, step.delay);
    });

    // Make the actual fetch call after the simulation steps finish
    setTimeout(() => {
      fetch('/api/market-pulse')
        .then(res => res.json())
        .then(data => {
          if (data.totalSyncedRoles) {
            setTotalSyncedRoles(data.totalSyncedRoles);
            setPlatformStatuses(data.platformStatuses);
            setSyncConsoleLogs(prev => [
              ...prev, 
              `[success] Sync complete! ${data.totalSyncedRoles.toLocaleString()} roles online.`,
              `[trend] ${data.trendText}`
            ]);
          } else {
            setSyncConsoleLogs(prev => [...prev, "[error] Sync failed, using cached values."]);
          }
          setIsSyncingHub(false);
        })
        .catch(err => {
          console.error(err);
          setSyncConsoleLogs(prev => [...prev, "[error] Sync failed, using cached values."]);
          setIsSyncingHub(false);
        });
    }, 3500);
  };

  // Job Search/Filters States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [atsFreeOnly, setAtsFreeOnly] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  // Resume paste state
  const [rawText, setRawText] = useState('');
  const [showRawPaste, setShowRawPaste] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Guide detailed view state
  const [openGuideIndex, setOpenGuideIndex] = useState(null);

  // Support FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Contact Form states
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  // Live Canadian Job Search via Google Grounding API
  const [isSearchingRealJobs, setIsSearchingRealJobs] = useState(false);

  const performRealJobSearch = async (queryVal, sectorVal) => {
    if (isSearchingRealJobs) return;
    setIsSearchingRealJobs(true);
    try {
      const res = await fetch('/api/search-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: queryVal, sector: sectorVal }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.jobs && Array.isArray(data.jobs)) {
          // Add unique IDs to the search results
          const newJobs = data.jobs.map((job, idx) => ({
            ...job,
            id: job.id || `live_search_${Date.now()}_${idx}`
          }));

          // Merge unique into the current jobs list
          const combined = [...newJobs, ...jobsList];
          const unique = [];
          const seen = new Set();
          for (const j of combined) {
            const key = `${j.title.toLowerCase()}_${j.company.toLowerCase()}`;
            if (!seen.has(key)) {
              seen.add(key);
              unique.push(j);
            }
          }
          setJobsList(unique);
        }
      }
    } catch (err) {
      console.error("Error searching real jobs:", err);
    } finally {
      setIsSearchingRealJobs(false);
    }
  };

  // Authentication States (Sign In / Sign Up)
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');

  // Editable Account Settings
  const [isEditingAccount, setIsEditingAccount] = useState(false);
  const [accountForm, setAccountForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    status: 'Actively Looking',
    minSalary: '$18.00 / hr'
  });

  // Custom skills editing
  const [newSkillTag, setNewSkillTag] = useState('');

  // Preset resume samples
  const sampleResumes = [
    {
      name: "Alex_Calgary_Grade11.txt",
      size: "1.2 KB",
      text: `Alex Mercer
Calgary, AB • alex.mercer@email.ca
EDUCATION:
Western Canada High School - Grade 11 Student (Expected Graduation: June 2027)

KEY SKILLS:
- Communication & Teamwork
- Social Media Content Creation (Instagram, TikTok)
- Time Management & Punctuality
- Quick Learner
- Organized & Detail-oriented

EXPERIENCE & PROJECTS:
- Volunteer Youth Camp Leader (YMCA Calgary, July 2025): Led sports activities for kids aged 6-10. Ensured safety and positive engagement.
- High School Drama Club Coordinator: Organized rehearsal schedules, managed props, and promoted show dates.
- Member of School Environment Club: Participated in local park clean-ups and waste reduction school presentations.

INTERESTS:
Customer Service, Retail, Hospitality`
    },
    {
      name: "Sarah_Toronto_Hospitality.txt",
      size: "1.4 KB",
      text: `Sarah Jenkins
Toronto, ON • s.jenkins@email.ca
EDUCATION:
George Brown College - Diploma in Hospitality Management (First Year Student, 2025-2026)

KEY SKILLS:
- Customer Relations & Empathy
- POS System Operation (Self-taught)
- Problem Solving
- Verbal & Written Communication
- Standard First Aid & CPR-C certified

EXPERIENCE & EXTRA-CURRICULARS:
- Event Volunteer (Toronto Student Career Fair, Sept 2025): Welcomed guests, scanned tickets, and distributed leaflets.
- High School Peer Tutor: Helped grade 9 students with mathematics and english homework twice a week.
- Part-Time Family Dog Walking & Pet Sitting: Managed schedules, provided attentive pet care, and maintained relations with local neighbors.

INTERESTS:
Customer Service, Hospitality, Administration`
    },
    {
      name: "Leo_Vancouver_TechGrad.txt",
      size: "1.5 KB",
      text: `Leo Chen
Vancouver, BC • l.chen@email.ca
EDUCATION:
Langara College - Associate Degree in Computer Science (Graduated April 2026)

KEY SKILLS:
- Python, HTML/CSS, basic SQL
- Technical Support & Hardware Troubleshooting
- Online Collaboration (Slack, Notion, Google Workspace)
- Structured Documentation & Filing
- Analytical Problem Solving

ACADEMIC PROJECTS:
- Student Grade Tracker (Python): Developed a CLI script to manage student courses, marks, and GPA averages. Available on GitHub.
- Local Business Website Redesign: Collaborated with a team of three to mock and design a responsive website prototype.
- Technology Tutor Voluntary: Taught seniors at West End Community Centre how to use tablets and video calling.

INTERESTS:
Tech, Administration, General`
    }
  ];

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const text = await file.text();
      setRawText(text);
      parseResumeText(text);
    }
  };

  const handleFileChange = async (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const text = await file.text();
      setRawText(text);
      parseResumeText(text);
    }
  };

  // Job filtering logic
  const filteredJobs = jobsList.filter(job => {
    const query = searchQuery.toLowerCase();
    const matchesQuery = !searchQuery || 
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.description.toLowerCase().includes(query) ||
      (job.requirements && job.requirements.toLowerCase().includes(query));

    const matchesSector = selectedSector === 'All' || job.sector.toLowerCase() === selectedSector.toLowerCase();
    const matchesType = selectedType === 'All' || job.type.toLowerCase() === selectedType.toLowerCase();
    const matchesAtsFree = !atsFreeOnly || job.isAtsFree;

    return matchesQuery && matchesSector && matchesType && matchesAtsFree;
  });

  // Handle Authentication submit (Email & Password)
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!authEmail || !authPassword) {
      setAuthError('Email and password are required.');
      return;
    }

    if (isSignUp && !authName) {
      setAuthError('Name is required for registration.');
      return;
    }

    login('email', authEmail, isSignUp ? authName : authEmail.split('@')[0]);

    // Reset fields
    setAuthEmail('');
    setAuthPassword('');
    setAuthName('');
    setActiveTab(0); // Redirect to main dashboard
  };

  const handleHomeSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(homeSearchInput);
    setActiveTab(1); // Redirect to Find Jobs (Tab 1)
    performRealJobSearch(homeSearchInput, selectedSector);
  };

  // Populate account editor form
  const startEditingAccount = () => {
    if (authSession) {
      setAccountForm({
        name: authSession.name || '',
        email: authSession.email || '',
        phone: authSession.phone || '416-555-0144',
        location: authSession.location || 'Toronto, ON',
        status: authSession.status || 'Actively Looking',
        minSalary: authSession.minSalary || '$18.00 / hr'
      });
      setIsEditingAccount(true);
    }
  };

  // Save account form changes
  const saveAccountChanges = (e) => {
    e.preventDefault();
    if (authSession) {
      const updatedSession = {
        ...authSession,
        ...accountForm
      };
      setAuthSession(updatedSession);
      
      // Sync with user profile if present
      if (userProfile) {
        useApp().setUserProfile({
          ...userProfile,
          name: accountForm.name,
          email: accountForm.email
        });
      }

      setIsEditingAccount(false);
    }
  };

  // Add a skill tag manually
  const handleAddSkillTag = (e) => {
    e.preventDefault();
    if (newSkillTag.trim() && userProfile) {
      const currentSkillsList = userProfile.parsedSkills.split(',').map(s => s.trim()).filter(Boolean);
      if (!currentSkillsList.includes(newSkillTag.trim())) {
        const updatedSkills = [...currentSkillsList, newSkillTag.trim()].join(', ');
        useApp().setUserProfile({
          ...userProfile,
          parsedSkills: updatedSkills
        });
      }
      setNewSkillTag('');
    }
  };

  // Remove a skill tag
  const handleRemoveSkillTag = (skillToRemove) => {
    if (userProfile) {
      const currentSkillsList = userProfile.parsedSkills.split(',').map(s => s.trim()).filter(Boolean);
      const updatedSkills = currentSkillsList.filter(s => s !== skillToRemove).join(', ');
      useApp().setUserProfile({
        ...userProfile,
        parsedSkills: updatedSkills
      });
    }
  };

  // Toggle interest sector in account preference
  const toggleInterestSector = (sector) => {
    if (userProfile) {
      useApp().setUserProfile({
        ...userProfile,
        interestSector: sector
      });
    }
  };

  // Guides contents
  const guides = [
    {
      title: "How to Bypass Corporate ATS Filters",
      summary: "Learn why automated resume systems screen you out and how to apply directly to bypass them entirely.",
      content: `The secret is simple: **Avoid the online application portal.** 
      
Most large organizations use screening algorithms to grade candidates. Because students lack formal career history, the ATS rejects them automatically. 
To beat it:
1. **Target small to mid-sized businesses:** They rarely use ATS software.
2. **Find the hiring manager's email:** Search LinkedIn, their website, or call the front desk to get the email address of the team lead.
3. **Write a cold outreach email:** Explain your value in 3 sentences and attach a clean, PDF resume.
4. **Walk in (for retail/hospitality):** Bring a printed copy of your resume between 2 PM and 4 PM (the slow hours). Ask to speak to the manager directly.`
    },
    {
      title: "Cold Emailing Rules & Templates",
      summary: "Copy-paste tested email scripts to get responses from hiring managers in Canada.",
      content: `### The Golden Rules of Cold Emails
1. **Short Subject Line:** E.g., "Student Query" or "Enthusiastic Student - localization role".
2. **Short Body:** Keep it under 150 words. Focus on how you can help *them*, not just why you need a job.
3. **Call to Action:** Ask for a brief 10-minute chat or coffee, rather than demanding an interview immediately.

### Template: Tech/Office Administration
**Subject:** Student Query: [Your Major] student interested in localization support

Hi [Manager Name],

I noticed [Company Name] works on game localization, and I've been following your recent projects. I'm a student at [College Name] studying Computer Science, and I recently built a localization script as a class project.

I would love to help verify English/French text formatting or test builds. If you have 5 minutes this week, I'd love to chat about potential student helper opportunities. 

I've attached my resume for your reference.

Best regards,
[Your Name]
[Your Email] • [Your Phone]`
    },
    {
      title: "Canadian Student Labor Rights",
      summary: "Understand your rights on minimum wage, working hours, and unpaid internships in Canada.",
      content: `### 1. Minimum Wage
In Canada, you are entitled to the provincial minimum wage, regardless of whether you are a student or working part-time. Ensure you are paid at least the provincial standard (e.g. Ontario is $17.20/hr, BC is $17.40/hr as of 2024/2025).

### 2. Unpaid Internships
Under Canadian provincial laws, unpaid internships are generally illegal unless:
- The internship is part of an approved school curriculum (co-op).
- The training is purely educational and you do not perform work that would otherwise be done by a paid employee.

### 3. Rest Periods
You are entitled to a lunch break (usually 30 minutes, unpaid) after 5 consecutive hours of work. Many provinces also mandate paid 10-minute breaks. Keep track of your hours!`
    }
  ];

  // 1. Fullscreen Loading Screen Gate
  if (siteLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#141312',
        color: '#F5F2EB',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Subtle Editorial Grid Lines */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '15%', width: '1px', backgroundColor: 'rgba(245, 242, 235, 0.03)' }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, right: '15%', width: '1px', backgroundColor: 'rgba(245, 242, 235, 0.03)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '25%', height: '1px', backgroundColor: 'rgba(245, 242, 235, 0.03)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '25%', height: '1px', backgroundColor: 'rgba(245, 242, 235, 0.03)' }} />

        <div style={{ textAlign: 'center', zIndex: 10 }}>
          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: '3.5rem', 
              fontWeight: 400, 
              letterSpacing: '-0.02em', 
              marginBottom: '1rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.2rem' 
            }}
          >
            Stujo<span className="accent-text">.</span>
          </motion.h1>

          {/* Loading details text */}
          <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
            <motion.p
              key={loadingStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.15em' }}
            >
              {[
                "BOOTING STUJO INTEGRATION PROTOCOLS...",
                "SYNCING CANADIAN JOB MARKET CHANNELS (INDEED, LINKEDIN)...",
                "ESTABLISHING SECURE ATS CORRELATION DATA NODES...",
                "READY."
              ][loadingStep]}
            </motion.p>
          </div>

          {/* Stark progress bar */}
          <div style={{ width: '240px', height: '1px', backgroundColor: '#2E2B27', margin: '0 auto', overflow: 'hidden', position: 'relative' }}>
            <motion.div
              initial={{ left: '-100%' }}
              animate={{ left: '0%' }}
              transition={{ duration: 2.8, ease: 'easeInOut' }}
              style={{ position: 'absolute', top: 0, bottom: 0, width: '100%', backgroundColor: 'var(--accent-color)' }}
            />
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center', gap: '2rem', fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <span>Indeed CA</span>
            <span>LinkedIn</span>
            <span>Glassdoor</span>
            <span>Workday</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Fullscreen Authentication Gate (Force Sign In / Sign Up)
  if (!authSession) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '3rem 1.5rem',
        position: 'relative',
        cursor: (isDesktop && cursorVisible) ? 'none' : 'auto'
      }}>
        {/* Side Gutters for consistency */}
        <div className="side-gutter-left">
          <div className="vertical-text-left">
            STUJO CAREER WORKSPACE • LOGIN REQUIRED
          </div>
        </div>
        <div className="side-gutter-right">
          <div className="vertical-text-right">
            EST. 2026 • SECURITY GATEWAY
          </div>
        </div>

        {/* Logo at the top */}
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 400, letterSpacing: '-0.03em' }}>
            Stujo<span className="accent-text">.</span>
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '0.3rem', fontWeight: 600 }}>
            Canadian Student Career Workspace
          </p>
        </div>

        <div style={{ maxWidth: '900px', width: '100%', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: '4rem', alignItems: 'center', zIndex: 10 }}>
          
          {/* Left Column: Branding Promo */}
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Unified Profile Hub
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.8rem', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, marginTop: '0.5rem', marginBottom: '1.5rem' }}>
              All your job networks, <span className="accent-text">unified</span> in one place.
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              Create your single master career profile on Stujo to synchronize job searches, optimize ATS formats, and track applications across Indeed, LinkedIn, Workday, and Glassdoor.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { title: "Zero Platform Juggle", text: "No more copying profile details or switching tabs between job boards." },
                { title: "AI-Powered ATS Optimizations", text: "Cross-reference every CV against corporate filters with Gemini feedback." },
                { title: "A Single Master Tracker", text: "A unified CRM kanban to monitor every job application stage." }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{ marginTop: '0.25rem', width: '16px', height: '16px', borderRadius: '50%', border: '1px solid var(--accent-color)', display: 'flex', alignItems: 'center', justifyCenter: 'center', flexShrink: 0 }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', margin: 'auto' }} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.1rem' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Auth form */}
          <div className="container-bordered" style={{ padding: '2.5rem', backgroundColor: 'var(--bg-primary)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 400, marginBottom: '0.25rem' }}>
              {isSignUp ? 'Create an Account' : 'Welcome Back'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '2rem' }}>
              {isSignUp ? 'Get started with your unified career profile.' : 'Sign in to access your unified job workspace.'}
            </p>

            {authError && (
              <div className="container-bordered" style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--accent-light)', borderColor: 'var(--accent-color)', color: 'var(--accent-color)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '4px' }}>
                <AlertCircle size={14} />
                <span>{authError}</span>
              </div>
            )}

            <form id="auth-form" onSubmit={handleAuthSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {isSignUp && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Alex Mercer"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@domain.ca"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
                      Password
                    </label>
                    {!isSignUp && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: 600, cursor: 'pointer' }}>
                        Forgot Password?
                      </span>
                    )}
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      style={{ width: '100%', padding: '0.65rem 2.5rem 0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <GradientButton 
                  onClick={() => document.getElementById('auth-form').requestSubmit()}
                  width="100%" 
                  height="44px" 
                  style={{ marginTop: '0.5rem' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--bg-primary)', fontSize: '0.9rem', fontWeight: 700 }}>
                    {isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight size={16} />
                  </span>
                </GradientButton>
              </div>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
              <span style={{ padding: '0 0.75rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>Or Continue With</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0.75rem' }}>
              <button 
                type="button"
                onClick={() => login('google')} 
                className="btn-outline" 
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.8rem', padding: '0.5rem', borderRadius: '4px' }}
              >
                Google
              </button>
              <button 
                type="button"
                onClick={() => login('github')} 
                className="btn-outline" 
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.8rem', padding: '0.5rem', borderRadius: '4px' }}
              >
                GitHub
              </button>
            </div>

            {/* Skip Option for Guest View */}
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => login('guest', 'Guest Student')}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                Skip authentication (Continue as Guest)
              </button>
            </div>

            <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <strong 
                style={{ color: 'var(--accent-color)', cursor: 'pointer' }}
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </strong>
            </p>
          </div>
        </div>

        {/* Custom Circular Cursor (Desktop Only) */}
        {isDesktop && cursorVisible && (
          <div
            className={`editorial-cursor ${isHoveringInteractive ? 'hovering' : ''}`}
            style={{
              position: 'fixed',
              left: `${mousePosition.x}px`,
              top: `${mousePosition.y}px`,
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', cursor: (isDesktop && cursorVisible) ? 'none' : 'auto' }}>
      {/* Left Gutter Sidebar */}
      <div className="side-gutter-left">
        <div className="vertical-text-left">
          STUJO CAREER WORKSPACE • INDEED • LINKEDIN • GLASSDOOR • WORKDAY
        </div>
      </div>

      {/* Right Gutter Sidebar */}
      <div className="side-gutter-right">
        <div className="vertical-text-right">
          🇨🇦 MADE FOR CANADIAN STUDENTS • EST. 2026 • PROTOCOL V1.0.0
        </div>
      </div>

      {/* Top Navbar */}
      <nav style={{ borderBottom: '1px solid var(--border-color)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-primary)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <h1 onClick={() => setActiveTab(0)} style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 400, cursor: 'pointer', color: 'var(--text-primary)' }}>
            Stujo<span className="accent-text">.</span>
          </h1>
          
          <div className="nav-tabs-wrapper" style={{
            position: 'fixed',
            bottom: isMobile ? '0' : 'auto',
            top: isMobile ? 'auto' : '0',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            marginBottom: isMobile ? '1.5rem' : '0',
            paddingTop: isMobile ? '0' : '1.5rem',
            pointerEvents: 'none'
          }}>
            <div className="nav-tabs" style={{
              pointerEvents: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: isDarkMode ? 'rgba(20, 19, 18, 0.85)' : 'rgba(250, 248, 245, 0.85)',
              border: '1px solid var(--border-color)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              padding: '6px',
              borderRadius: '9999px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
              transition: 'all 0.2s ease'
            }}>
              {[
                { id: 0, label: 'Home', icon: HomeIcon },
                { id: 1, label: 'Find Jobs', icon: Briefcase },
                { id: 2, label: 'ATS Scanner', icon: FileText },
                { id: 3, label: 'My Tracker', icon: Calendar },
                { id: 4, label: 'Guides', icon: BookOpen },
                { id: 5, label: 'Support', icon: HelpCircle },
                { id: 6, label: 'My Account', icon: User }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      background: 'transparent',
                      border: 'none',
                      padding: isMobile ? '8px 12px' : '8px 20px',
                      fontSize: '0.85rem',
                      fontWeight: isActive ? '700' : '500',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      borderRadius: '9999px',
                      transition: 'all 0.2s ease',
                      zIndex: 1
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                  >
                    <span style={{ display: isMobile ? 'none' : 'inline' }}>
                      {tab.label}
                    </span>
                    <span style={{ display: isMobile ? 'flex' : 'none', alignItems: 'center' }}>
                      <Icon size={16} strokeWidth={2} />
                    </span>

                    {isActive && (
                      <motion.div
                        layoutId="lamp"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          backgroundColor: 'var(--accent-light)',
                          border: '1px solid var(--accent-color)',
                          borderRadius: '9999px',
                          zIndex: -1
                        }}
                        initial={false}
                        transition={{
                          type: 'spring',
                          stiffness: 350,
                          damping: 35
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {authSession ? (
            <div 
              role="button"
              tabIndex={0}
              onClick={() => setActiveTab(6)}
              className="acc-gradient-btn"
              style={{
                '--r': '0deg',
                cursor: 'pointer'
              }}
            >
              <div className="acc-gradient-btn-text">
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isDarkMode ? '#81c784' : '#2e7d32' }} />
                <span>{authSession.name.split(' ')[0]}</span>
                {userProfile && userProfile.isResumeAnalyzed && (
                  <span style={{ color: 'var(--accent-color)', fontWeight: 700, marginLeft: '0.2rem' }}>{userProfile.atsScore}</span>
                )}
              </div>
            </div>
          ) : (
            <button 
              className="btn-primary" 
              onClick={() => setActiveTab(6)}
              style={{ fontSize: '0.85rem', padding: '8px 16px', borderRadius: '24px' }}
            >
              Log In
            </button>
          )}
          
          {authSession ? (
            <button onClick={logout} className="btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px', borderRadius: '24px' }}>
              Sign Out
            </button>
          ) : (
            <button className="btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px', borderRadius: '24px' }}>
              Partner Portal
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '3rem 2rem', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          
            {activeTab === 0 && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Home Page Layout */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', width: '100%', margin: '0 auto', maxWidth: '1400px' }}>
                
                {/* 1. TOP SECTION: Right-Aligned Column (Title + Slim Sticker) */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    gap: '3rem',
                    width: '100%',
                    minHeight: '220px',
                    position: 'relative',
                    paddingTop: '1rem'
                  }}
                >
                  {/* Right Side: Title + Slim Sticker Side-by-Side */}
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: isDesktop ? 'row' : 'column', 
                    alignItems: 'center', 
                    gap: isDesktop ? '3rem' : '1.5rem', 
                    maxWidth: '100%', 
                    width: isDesktop ? 'auto' : '100%',
                    textAlign: isDesktop ? 'right' : 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{ maxWidth: '650px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Stujo Career Workspace
                      </span>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: isDesktop ? '4.8rem' : '3rem', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: '0.5rem', marginBottom: '1rem' }}>
                        Land the job,<br />
                        <span className="accent-text">not just find it.</span>
                      </h2>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                        One smart hub to aggregate Indeed, LinkedIn, Workday, and Glassdoor.
                      </p>
                    </div>

                    {/* Slim Sticker: Unified Market Hub */}
                    <motion.div
                      whileHover={{ translateY: -2 }}
                      style={{
                        width: isDesktop ? '420px' : '100%',
                        maxWidth: '420px',
                        padding: '1.5rem',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        position: 'relative',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <div className={isSyncingHub ? "spin" : "pulse-dot"} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {isSyncingHub ? <RefreshCw size={10} color="var(--accent-color)" /> : <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#66bb6a' }} />}
                          </div>
                          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: isSyncingHub ? 'var(--accent-color)' : '#2e7d32', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {isSyncingHub ? "Syncing..." : "Engine Active"}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={triggerHubSync}
                          disabled={isSyncingHub}
                          className="btn-outline"
                          style={{
                            fontSize: '0.65rem',
                            padding: '4px 10px',
                            borderRadius: '12px'
                          }}
                        >
                          {isSyncingHub ? "Syncing" : "Sync Now"}
                        </button>
                      </div>

                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, margin: '0 0 1rem 0' }}>
                        Unified Market Hub
                      </h4>

                      {/* Live platforms tight list */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
                        {Object.keys(platformStatuses).map((name) => {
                          const plat = platformStatuses[name];
                          return (
                            <div
                              key={name}
                              onClick={() => setSelectedPlatformDetails(selectedPlatformDetails === name ? null : name)}
                              style={{
                                padding: '0.5rem 0.75rem',
                                backgroundColor: 'var(--bg-secondary)',
                                border: selectedPlatformDetails === name ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                                borderRadius: '3px',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                              }}
                            >
                              <span style={{ fontWeight: 600, fontSize: '0.7rem', color: 'var(--text-primary)' }}>{name}</span>
                              <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: plat.connected ? '#66bb6a' : 'var(--accent-color)' }} />
                            </div>
                          );
                        })}
                      </div>

                      {/* Console details or status message */}
                      {selectedPlatformDetails ? (
                        <div style={{ padding: '0.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '3px', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                            <span>{selectedPlatformDetails}</span>
                            <span style={{ color: 'var(--accent-color)' }}>{platformStatuses[selectedPlatformDetails].syncedCount} Roles</span>
                          </div>
                          {platformStatuses[selectedPlatformDetails].description.substring(0, 70)}...
                        </div>
                      ) : isSyncingHub ? (
                        <div style={{ padding: '0.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '3px', fontSize: '0.65rem', color: 'var(--text-primary)', fontFamily: 'monospace', marginBottom: '0.75rem', maxHeight: '50px', overflowY: 'auto' }}>
                          {syncConsoleLogs[syncConsoleLogs.length - 1]}
                        </div>
                      ) : null}

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Roles Synced:</span>
                        <span style={{ color: 'var(--accent-color)' }}>{totalSyncedRoles.toLocaleString()}</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* 2. CENTER SECTION: Centered Big Search Bar */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    padding: '1rem 0'
                  }}
                >
                  <form 
                    onSubmit={handleHomeSearchSubmit} 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '30px',
                      padding: '0.5rem 0.5rem 0.5rem 2rem',
                      width: '100%',
                      maxWidth: '1200px',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.03)',
                      transition: 'border-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => { 
                      e.currentTarget.style.borderColor = 'var(--text-primary)';
                    }}
                    onMouseLeave={(e) => { 
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                    }}
                  >
                    <Search size={20} color="var(--text-secondary)" style={{ marginRight: '0.75rem', flexShrink: 0 }} />
                    <input
                      type="text"
                      placeholder="Search job titles, companies, keywords, or skills..."
                      value={homeSearchInput}
                      onChange={(e) => setHomeSearchInput(e.target.value)}
                      style={{
                        border: 'none',
                        outline: 'none',
                        fontSize: '1.05rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                        width: '100%',
                        backgroundColor: 'transparent'
                      }}
                    />
                    <button 
                      type="submit" 
                      className="btn-primary" 
                      style={{
                        padding: '12px 36px',
                        borderRadius: '24px',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                      }}
                    >
                      Search
                    </button>
                  </form>
                </motion.div>

                {/* 3. BOTTOM SECTION: Wide Side-by-Side Centered Cards */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isDesktop ? '1fr 1fr' : '1fr',
                    gap: isDesktop ? '2.5rem' : '1.5rem',
                    width: '100%',
                    maxWidth: '1200px',
                    margin: '0 auto'
                  }}
                >
                  {/* ATS Scanner Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                    className="container-bordered" 
                    style={{ 
                      padding: '2.5rem', 
                      backgroundColor: 'var(--bg-primary)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      height: '240px',
                    }}
                  >
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: '1.5rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText size={20} color="var(--accent-color)" /> ATS Keyword Scanner
                      </h3>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        Upload your resume or use sample student profiles to check compatibility scores and get automated keyword suggestions.
                      </p>
                    </div>
                    <button 
                      type="button" 
                      className="btn-primary" 
                      onClick={() => setActiveTab(2)} 
                      style={{ width: 'fit-content', fontSize: '0.85rem', padding: '10px 20px' }}
                    >
                      Scan Resume
                    </button>
                  </motion.div>

                  {/* CRM Tracker Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="container-bordered" 
                    style={{ 
                      padding: '2.5rem', 
                      backgroundColor: 'var(--bg-primary)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      height: '240px',
                    }}
                  >
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: '1.5rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={20} color="var(--accent-color)" /> Tracker CRM Board
                      </h3>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        A single dashboard kanban to monitor, save, and log active job applications across Indeed, LinkedIn, and Workday.
                      </p>
                    </div>
                    <button 
                      type="button" 
                      className="btn-primary" 
                      onClick={() => setActiveTab(3)} 
                      style={{ width: 'fit-content', fontSize: '0.85rem', padding: '10px 20px' }}
                    >
                      Open Tracker
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 1: FIND JOBS (HOME & SEARCH) */}
          {activeTab === 1 && (
            <motion.div
              key="tab-jobs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Hero header */}
              <div className="responsive-flex-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', gap: '2rem' }}>
                <div style={{ maxWidth: '750px' }}>
                  <h2 className="hero-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '3.2rem', fontWeight: 400, lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: '1rem' }}>
                    Indeed, LinkedIn, Glassdoor, and Workday.<br/>
                    <span className="accent-text">Indulged in one single place.</span>
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '650px' }}>
                    Stop juggling dozens of tabs, passwords, and job profiles. Sync your resume, optimize your ATS score, browse all Canadian platforms, and track every application in a single unified dashboard.
                  </p>
                </div>
                {!userProfile && (
                  <div className="container-bordered" style={{ padding: '1.5rem', width: '100%', maxWidth: isMobile ? '100%' : '320px', backgroundColor: 'var(--bg-primary)' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 400, marginBottom: '0.5rem' }}>Scan Your CV First</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.45 }}>
                      Extract your core skills using Gemini AI to cross-match qualifications and build your unified profile.
                    </p>
                    <button type="button" className="btn-primary" onClick={() => setActiveTab(2)} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                      Go to Scanner <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>

              {/* Main Workspace Layout */}
              <div className="responsive-flex-row" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', marginTop: '1rem', justifyContent: 'center' }}>
                
                {/* Left Side: Animated Sector & Location Filter Container */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="container-bordered mobile-hide"
                  style={{ 
                    width: '260px', 
                    flexShrink: 0, 
                    backgroundColor: 'var(--bg-primary)', 
                    padding: '1.75rem', 
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.75rem',
                    position: 'sticky',
                    top: '100px'
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-color)' }} />
                      Sector Selector
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      {['All', 'Tech', 'Retail', 'Customer Service', 'Administration', 'Hospitality', 'General'].map(sector => (
                        <button
                          key={sector}
                          onClick={() => setSelectedSector(sector)}
                          style={{
                            textAlign: 'left',
                            background: 'transparent',
                            border: 'none',
                            padding: '0.4rem 0.5rem',
                            fontSize: '0.85rem',
                            fontWeight: selectedSector === sector ? 700 : 500,
                            color: selectedSector === sector ? 'var(--accent-color)' : 'var(--text-primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transition: 'all 0.2s'
                          }}
                        >
                          {sector}
                          {selectedSector === sector && <Check size={14} color="var(--accent-color)" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                    <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--text-primary)' }} />
                      Location Format
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      {['All', 'Remote', 'Hybrid', 'On-site'].map(type => (
                        <button
                          key={type}
                          onClick={() => setSelectedType(type)}
                          style={{
                            textAlign: 'left',
                            background: 'transparent',
                            border: 'none',
                            padding: '0.4rem 0.5rem',
                            fontSize: '0.85rem',
                            fontWeight: selectedType === type ? 700 : 500,
                            color: selectedType === type ? 'var(--accent-color)' : 'var(--text-primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transition: 'all 0.2s'
                          }}
                        >
                          {type}
                          {selectedType === type && <Check size={14} color="var(--accent-color)" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <input
                      id="ats-free-toggle"
                      type="checkbox"
                      checked={atsFreeOnly}
                      onChange={(e) => setAtsFreeOnly(e.target.checked)}
                      style={{ width: '15px', height: '15px', accentColor: 'var(--accent-color)', cursor: 'pointer' }}
                    />
                    <label htmlFor="ats-free-toggle" style={{ fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer', color: 'var(--text-primary)' }}>
                      Only show ATS-Free Jobs
                    </label>
                  </div>
                </motion.div>

                {/* Middle Column: Entirely for the Jobs List + Big Animated Solved Problem Banner */}
                <div style={{ flex: 1, maxWidth: '750px', display: 'flex', flexDirection: 'column' }}>
                  
                  {/* Search bar */}
                  <div className="container-bordered" style={{ display: 'flex', alignItems: 'center', padding: '0.35rem 0.35rem 0.35rem 1rem', marginBottom: '1.5rem', backgroundColor: 'var(--bg-primary)', borderRadius: '24px' }}>
                    <Search size={18} color="var(--text-secondary)" style={{ marginRight: '0.5rem' }} />
                    <input
                      type="text"
                      placeholder="Search job title, company name, city, or skills..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          performRealJobSearch(searchQuery, selectedSector);
                        }
                      }}
                      style={{ border: 'none', width: '100%', outline: 'none', fontSize: '0.95rem', color: 'var(--text-primary)', backgroundColor: 'transparent' }}
                    />
                    <button
                      onClick={() => performRealJobSearch(searchQuery, selectedSector)}
                      disabled={isSearchingRealJobs}
                      className="btn-primary"
                      style={{
                        padding: '8px 16px',
                        fontSize: '0.8rem',
                        borderRadius: '16px'
                      }}
                    >
                      {isSearchingRealJobs ? 'Searching...' : 'Search Real-Time'}
                    </button>
                  </div>

                  {/* Mobile Filter Button and Drawer */}
                  {activeTab === 1 && (
                    <div className="desktop-hide">
                      <button 
                        className="mobile-filter-btn"
                        onClick={() => setIsFilterOpen(true)}
                      >
                        <Search size={14} color="var(--accent-color)" /> Filter Jobs
                      </button>

                      <div 
                        className={`mobile-filter-overlay ${isFilterOpen ? 'open' : ''}`}
                        onClick={() => setIsFilterOpen(false)}
                      />

                      <div className={`mobile-filter-drawer ${isFilterOpen ? 'open' : ''}`}>
                        <div className="drawer-drag-handle" />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 400 }}>Filters</h2>
                          <button 
                            onClick={() => setIsFilterOpen(false)}
                            style={{ background: 'var(--bg-secondary)', border: 'none', padding: '0.5rem', borderRadius: '50%', display: 'flex' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                          <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Sector</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                              {['All', 'Tech', 'Retail', 'Customer Service', 'Administration', 'Hospitality', 'General'].map(sector => (
                                <button
                                  key={sector}
                                  onClick={() => setSelectedSector(sector)}
                                  style={{
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '12px',
                                    fontSize: '0.8rem',
                                    fontWeight: selectedSector === sector ? 700 : 500,
                                    backgroundColor: selectedSector === sector ? 'var(--text-primary)' : 'var(--bg-secondary)',
                                    color: selectedSector === sector ? 'var(--bg-primary)' : 'var(--text-primary)',
                                    border: '1px solid var(--border-color)',
                                  }}
                                >
                                  {sector}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Location</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                              {['All', 'Remote', 'Hybrid', 'On-site'].map(type => (
                                <button
                                  key={type}
                                  onClick={() => setSelectedType(type)}
                                  style={{
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '12px',
                                    fontSize: '0.8rem',
                                    fontWeight: selectedType === type ? 700 : 500,
                                    backgroundColor: selectedType === type ? 'var(--text-primary)' : 'var(--bg-secondary)',
                                    color: selectedType === type ? 'var(--bg-primary)' : 'var(--text-primary)',
                                    border: '1px solid var(--border-color)',
                                  }}
                                >
                                  {type}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <input
                              id="mobile-ats-free-toggle"
                              type="checkbox"
                              checked={atsFreeOnly}
                              onChange={(e) => setAtsFreeOnly(e.target.checked)}
                              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-color)' }}
                            />
                            <label htmlFor="mobile-ats-free-toggle" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                              Only show ATS-Free Jobs
                            </label>
                          </div>

                          <button 
                            className="btn-primary" 
                            onClick={() => setIsFilterOpen(false)}
                            style={{ width: '100%', marginTop: '1rem' }}
                          >
                            Apply Filters
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Jobs Count and Reset */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      Showing {filteredJobs.length} openings
                    </span>
                    {(searchQuery || selectedSector !== 'All' || selectedType !== 'All' || atsFreeOnly) && (
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedSector('All');
                          setSelectedType('All');
                          setAtsFreeOnly(false);
                        }}
                        style={{ border: 'none', background: 'transparent', color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
                      >
                        Reset filters
                      </button>
                    )}
                  </div>

                  {/* Jobs Feed Grid */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filteredJobs.length > 0 ? (
                      filteredJobs.map(job => (
                        <div
                          key={job.id}
                          className="container-bordered"
                          style={{
                            padding: '1.5rem',
                            backgroundColor: 'var(--bg-primary)',
                            cursor: 'pointer',
                            borderLeft: job.isSaved ? '3px solid var(--accent-color)' : '1px solid var(--border-color)',
                            position: 'relative'
                          }}
                          onClick={() => setSelectedJob(job)}
                        >
                          <div className="responsive-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                            <div>
                              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                {job.company}
                              </span>
                              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 400, margin: '0.1rem 0 0.4rem 0' }}>
                                {job.title}
                              </h3>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', whiteSpace: 'nowrap' }}>
                                  <MapPin size={13} /> {job.location}
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', whiteSpace: 'nowrap' }}>
                                  <Calendar size={13} /> {job.type}
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', whiteSpace: 'nowrap' }}>
                                  <DollarSign size={13} /> {job.salary}
                                </span>
                              </div>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              {job.isAtsFree && (
                                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#1b5e20', backgroundColor: '#e8f5e9', padding: '0.2rem 0.5rem', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                  ATS-Free
                                </span>
                              )}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSaveJob(job.id);
                                }}
                                style={{
                                  background: 'transparent',
                                  border: 'none',
                                  cursor: 'pointer',
                                  color: job.isSaved ? 'var(--accent-color)' : 'var(--text-secondary)',
                                  padding: '0.25rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <Heart size={18} fill={job.isSaved ? 'var(--accent-color)' : 'none'} />
                              </button>
                            </div>
                          </div>

                          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {job.description}
                          </p>

                          {userProfile && job.searchMatchReason && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'var(--bg-secondary)', padding: '0.5rem 0.75rem', borderRadius: '3px', fontSize: '0.8rem', borderLeft: '2px solid var(--accent-color)' }}>
                              <span style={{ fontWeight: 700 }}>AI Match:</span>
                              <span style={{ color: 'var(--text-secondary)' }}>{job.searchMatchReason}</span>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="container-bordered" style={{ padding: '3.5rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-primary)' }}>
                        <Briefcase size={36} style={{ color: 'var(--border-color)', marginBottom: '0.75rem' }} />
                        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '0.5rem' }}>No student openings found</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '380px', margin: '0 auto' }}>
                          Try relaxing your search terms or filters. If you recently scanned, try generating customized openings again.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: ATS RESUME SCANNER */}
          {activeTab === 2 && (
            <motion.div
              key="tab-scanner"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ maxWidth: '850px', margin: '0 auto' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                  ATS Scanner & Keyword Advisor
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '2.5rem' }}>
                  Analyze your CV for hidden skills, evaluate ATS compatibility, and request targeted improvement checklists.
                </p>

                {errorMsg && (
                  <div className="container-bordered" style={{ padding: '0.75rem 1.25rem', backgroundColor: 'var(--accent-light)', borderColor: 'var(--accent-color)', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', borderRadius: '4px' }}>
                    <AlertCircle size={16} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{errorMsg}</span>
                  </div>
                )}

                {/* Scorecard Display if Analyzed */}
                {userProfile && userProfile.isResumeAnalyzed && !isAnalyzing ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                    
                    {/* Header Panel */}
                    <div className="container-bordered" style={{ padding: '2.5rem', backgroundColor: isDarkMode ? '#1c1a18' : '#FAF8F5', border: '1px solid var(--border-color)', position: 'relative' }}>
                      <button
                        onClick={resetProfile}
                        style={{
                          position: 'absolute',
                          top: '1.5rem',
                          right: '1.5rem',
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--accent-color)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.8rem',
                          fontWeight: 700
                        }}
                      >
                        <Trash2 size={14} /> Clear & Re-scan
                      </button>

                      <span style={{ color: 'var(--accent-color)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Scan Report
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 400, marginTop: '0.25rem', marginBottom: '0.5rem' }}>
                        {userProfile.name}
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                        {userProfile.email ? `${userProfile.email} • ` : ''}{userProfile.education}
                      </p>
                      
                      <div className="responsive-flex-row" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                        <div style={{
                          width: '64px',
                          height: '64px',
                          borderRadius: '50%',
                          border: '2px solid var(--accent-color)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'var(--accent-light)'
                        }}>
                          <span style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-color)' }}>{userProfile.atsScore}</span>
                        </div>
                        <div>
                          <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>ATS Compatibility Rating</h4>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.45 }}>
                            {userProfile.atsScore >= 75 
                              ? "Excellent. Your resume uses clear vocabulary suitable for parsing." 
                              : "Needs Optimization. Key keywords are missing or formatting blocks algorithmic screeners."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Scanned Skills Grid */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '1rem' }}>
                        🔍 Extracted Skills
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                        Gemini identified these transferable assets in your resume content:
                      </p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {userProfile.parsedSkills.split(',').map((skill, index) => {
                          const trimS = skill.trim();
                          if (!trimS) return null;
                          return (
                            <span key={index} style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.35rem 0.75rem', borderRadius: '12px' }}>
                              {trimS}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Strengths Grid */}
                    {userProfile.strengths && userProfile.strengths.length > 0 && (
                      <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '1rem' }}>
                          ⚡ Identified Core Strengths
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {userProfile.strengths.map((str, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                              <Check size={16} color="var(--accent-color)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                              <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{str}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actionable Feedback */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '1rem' }}>
                        📋 ATS Improvement Recommendations
                      </h4>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                        {userProfile.resumeFeedback}
                      </div>
                    </div>

                    {/* Job Seeder Action */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', border: '1px dashed var(--accent-color)', textAlign: 'center', borderRadius: '4px' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '0.5rem' }}>
                        Want to refresh customized job matches?
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', maxWidth: '500px', margin: '0 auto 1.25rem auto' }}>
                        Re-generate AI openings targeting your preference: <strong style={{ color: 'var(--text-primary)' }}>{userProfile.interestSector}</strong>
                      </p>
                      
                      {isGeneratingJobs ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                          <RefreshCw size={16} className="spin" color="var(--accent-color)" />
                          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Refreshing matching database...</span>
                        </div>
                      ) : (
                        <button className="btn-primary" onClick={() => generateCustomJobs(userProfile)}>
                          Re-compile Match Directory
                        </button>
                      )}
                    </div>

                  </div>
                ) : (
                  
                  /* Upload Form view */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* Drag Zone */}
                    {!showRawPaste ? (
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => document.getElementById('file-picker').click()}
                        className="container-bordered"
                        style={{
                          padding: '4.5rem 2rem',
                          textAlign: 'center',
                          border: dragActive ? '1px solid var(--accent-color)' : '1px dashed var(--border-color)',
                          backgroundColor: dragActive ? 'var(--bg-secondary)' : 'var(--bg-primary)',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <input
                          id="file-picker"
                          type="file"
                          accept=".txt"
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />
                        <Upload size={36} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
                        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 400, marginBottom: '0.5rem' }}>
                          Drag and Drop Resume File
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                          Supports .txt files. Max size 5MB.
                        </p>
                        
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                          <button className="btn-primary" onClick={(e) => { e.stopPropagation(); document.getElementById('file-picker').click(); }}>
                            Browse Local Files
                          </button>
                          <button
                            className="btn-outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowRawPaste(true);
                            }}
                          >
                            Paste Text Instead
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 400, marginBottom: '1rem' }}>Paste Resume Text</h3>
                        <textarea
                          placeholder="Paste the raw text of your resume here..."
                          value={rawText}
                          onChange={(e) => setRawText(e.target.value)}
                          style={{
                            width: '100%',
                            height: '220px',
                            padding: '1rem',
                            border: '1px solid var(--border-color)',
                            borderRadius: '4px',
                            fontFamily: 'inherit',
                            fontSize: '0.9rem',
                            outline: 'none',
                            marginBottom: '1.5rem',
                            resize: 'vertical',
                            backgroundColor: 'transparent',
                            color: 'var(--text-primary)'
                          }}
                        />
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                          <button className="btn-outline" onClick={() => setShowRawPaste(false)}>
                            Cancel
                          </button>
                          <button
                            className="btn-primary"
                            disabled={!rawText.trim() || isAnalyzing}
                            onClick={() => parseResumeText(rawText)}
                          >
                            {isAnalyzing ? 'Analyzing...' : 'Scan Resume'}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Presets Grid */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 400, marginBottom: '0.75rem' }}>
                        💡 Quick Sandbox Presets
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.45 }}>
                        Perfect for testing without uploading your own file. Choose a profile preset to instantly run a simulated resume scanning analysis:
                      </p>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {sampleResumes.map((sample, index) => (
                          <div
                            key={index}
                            onClick={() => {
                              setRawText(sample.text);
                              parseResumeText(sample.text);
                            }}
                            className="container-bordered"
                            style={{
                              padding: '1rem 1.25rem',
                              cursor: 'pointer',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              backgroundColor: 'var(--bg-secondary)',
                              transition: 'all 0.15s ease'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--text-primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }}
                          >
                            <div>
                              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{sample.name}</span>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>{sample.size}</span>
                            </div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                              Load Preset <ArrowRight size={14} />
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {isAnalyzing && (
                      <div className="container-bordered" style={{ padding: '2.5rem', backgroundColor: 'var(--bg-secondary)', textAlign: 'center' }}>
                        <RefreshCw size={28} className="spin" color="var(--accent-color)" style={{ marginBottom: '1rem', marginLeft: 'auto', marginRight: 'auto' }} />
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 400, marginBottom: '0.5rem' }}>
                          Analyzing Resume Attributes...
                        </h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '350px', margin: '0 auto' }}>
                          Gemini is extracting education details, listing transferable skills, and calculating your initial ATS scores.
                        </p>
                      </div>
                    )}

                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 3: MY TRACKER (CRM BOARD) */}
          {activeTab === 3 && (
            <motion.div
              key="tab-tracker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                Application CRM Board
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '2.5rem' }}>
                Organize your jobs, record outreach dates, and transition status categories from a clean board interface.
              </p>

              <div className="responsive-grid-5" style={{ display: 'grid', gap: '1rem', alignItems: 'flex-start' }}>
                
                {[
                  { label: 'Saved', status: 'Saved' },
                  { label: 'Applied', status: 'Applied' },
                  { label: 'Interviewing', status: 'Interviewing' },
                  { label: 'Offered', status: 'Offered' },
                  { label: 'Rejected', status: 'Rejected' }
                ].map(column => {
                  
                  // Filter jobs in this column
                  const colJobs = jobsList.filter(job => {
                    if (column.status === 'Saved') {
                      return job.isSaved && !job.applicationStatus;
                    }
                    return job.applicationStatus === column.status;
                  });

                  return (
                    <div key={column.status} style={{ minWidth: '180px' }}>
                      {/* Column Header */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.65rem 0.5rem',
                        borderBottom: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-primary)',
                        marginBottom: '0.75rem'
                      }}>
                        <span style={{ fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
                          {column.label}
                        </span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: '12px' }}>
                          {colJobs.length}
                        </span>
                      </div>

                      {/* Column Content */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minHeight: '300px', backgroundColor: 'var(--bg-secondary)', padding: '0.4rem', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                        {colJobs.length > 0 ? (
                          colJobs.map(job => (
                            <div
                              key={job.id}
                              className="container-bordered"
                              style={{
                                padding: '0.85rem',
                                backgroundColor: 'var(--bg-primary)',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                              }}
                              onClick={() => setSelectedJob(job)}
                            >
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                {job.company}
                              </span>
                              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0.1rem 0 0.4rem 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-primary)' }}>
                                {job.title}
                              </h4>
                              
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                  {job.location}
                                </span>
                                
                                <select
                                  value={job.applicationStatus || 'Saved'}
                                  onChange={(e) => {
                                    const nextStatus = e.target.value;
                                    if (nextStatus === 'Saved') {
                                      // If set to Saved, clear application status, make sure isSaved is true
                                      updateJobApplicationStatus(job.id, null);
                                      if (!job.isSaved) toggleSaveJob(job.id);
                                    } else {
                                      updateJobApplicationStatus(job.id, nextStatus);
                                    }
                                  }}
                                  onClick={(e) => e.stopPropagation()}
                                  style={{
                                    fontSize: '0.7rem',
                                    padding: '2px 4px',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '2px',
                                    backgroundColor: 'transparent',
                                    color: 'var(--text-primary)',
                                    fontWeight: 600,
                                    outline: 'none',
                                    cursor: 'pointer'
                                  }}
                                >
                                  <option value="Saved">Saved</option>
                                  <option value="Applied">Applied</option>
                                  <option value="Interviewing">Interviewing</option>
                                  <option value="Offered">Offered</option>
                                  <option value="Rejected">Rejected</option>
                                </select>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                            Empty column
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

              </div>
            </motion.div>
          )}

          {/* TAB 4: CAREER GUIDES */}
          {activeTab === 4 && (
            <motion.div
              key="tab-guides"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                Career Resource Library
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '2.5rem' }}>
                Review Canadian labor rights, read bypass guides, and customize outreach email scripts.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '850px' }}>
                {guides.map((guide, idx) => {
                  const isOpen = openGuideIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="container-bordered"
                      style={{ padding: '1.5rem', backgroundColor: 'var(--bg-primary)', cursor: 'pointer' }}
                      onClick={() => setOpenGuideIndex(isOpen ? null : idx)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 400 }}>{guide.title}</h3>
                          {!isOpen && (
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem', lineHeight: 1.45 }}>
                              {guide.summary}
                            </p>
                          )}
                        </div>
                        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      </div>

                      {isOpen && (
                        <div
                          style={{
                            marginTop: '1.25rem',
                            borderTop: '1px solid var(--border-color)',
                            paddingTop: '1.25rem',
                            fontSize: '0.9rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.6,
                            whiteSpace: 'pre-line'
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {guide.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 5: SUPPORT FAQ */}
          {activeTab === 5 && (
            <motion.div
              key="tab-support"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '4rem' }}>
                
                {/* FAQs Accordion */}
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                    Frequently Asked Questions
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2.5rem' }}>
                    Quick answers regarding scan algorithms, database seed updates, and bypass tools.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                      {
                        q: "Why is my ATS score low on student resumes?",
                        a: "Algorithms screen for specific corporate job titles and years of professional history. Because student resumes are heavy on coursework, volunteerism, and hobbies, standard parsers score them poorly. Stujo helps identify transferable assets and advises applying directly to avoid these screens."
                      },
                      {
                        q: "How does the AI Job Matching work?",
                        a: "Once you upload a resume, Gemini extracts your transferable skills and targets sectors. It then queries the model to generate 4 highly realistic, entry-level, ATS-free Canadian openings matching your background, offering a direct application path like manager email or direct google form link."
                      },
                      {
                        q: "Are these real jobs?",
                        a: "We seed standard verified Canadian openings (TPL, Bloom, local cafes) that accept direct student applications. The AI-generated jobs represent plausible, realistic openings in Canadian cities tailored to your skillset to demonstrate how you can pitch yourself."
                      },
                      {
                        q: "How can I configure my Gemini API Key?",
                        a: "Create a '.env' or '.env.local' file in your web directory, and set 'GEMINI_API_KEY=your_key_here'. The application reads it server-side, protecting your key from being exposed to the browser."
                      }
                    ].map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={idx}
                          className="container-bordered"
                          style={{ padding: '1rem 1.25rem', backgroundColor: 'var(--bg-primary)', cursor: 'pointer' }}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'stretch' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: '1rem' }}>
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{faq.q}</span>
                            <span style={{ flexShrink: 0, color: 'var(--text-secondary)' }}>
                              {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                            </span>
                          </div>
                          {isOpen && (
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.75rem', lineHeight: 1.55 }}>
                              {faq.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Support Form */}
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                    Get in Touch
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2.5rem' }}>
                    Have feedback or questions? Send us a message, and our student advocacy team will reach out.
                  </p>

                  <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                    {contactSubmitted ? (
                      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                        <Check size={36} color="var(--accent-color)" style={{ marginBottom: '1rem', marginLeft: 'auto', marginRight: 'auto' }} />
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 400, marginBottom: '0.5rem' }}>Message Sent!</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                          Thank you for reaching out. We will respond to your query shortly.
                        </p>
                        <button className="btn-outline" onClick={() => setContactSubmitted(false)}>
                          Send Another Message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (contactForm.name && contactForm.email && contactForm.message) {
                          setContactSubmitted(true);
                          setContactForm({ name: '', email: '', message: '' });
                        }
                      }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                              Your Name
                            </label>
                            <input
                              type="text"
                              required
                              value={contactForm.name}
                              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                              style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                            />
                          </div>

                          <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                              Email Address
                            </label>
                            <input
                              type="email"
                              required
                              value={contactForm.email}
                              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                              style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                            />
                          </div>

                          <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                              Message
                            </label>
                            <textarea
                              required
                              rows={5}
                              value={contactForm.message}
                              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                              style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)', resize: 'vertical' }}
                            />
                          </div>

                          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                            Submit Request
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 6: MY ACCOUNT / PROFILE PORTAL */}
          {activeTab === 6 && (
            <motion.div
              key="tab-account"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {!authSession ? (
                
                /* SIGN IN / SIGN UP COMPONENT */
                <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: '4rem', alignItems: 'center', padding: '2rem 0' }}>
                  
                  {/* Left Column: Branding Promo */}
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 900, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Unified Profile Hub
                    </span>
                    <h2 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                      All your job networks, <span style={{ color: 'var(--accent-color)' }}>unified</span> in one place.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.5, marginBottom: '2rem' }}>
                      Create your single master career profile on Stujo to synchronize job searches, optimize ATS formats, and track applications across Indeed, LinkedIn, Workday, and Glassdoor.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      {[
                        { title: "Zero Platform Juggle", text: "No more copying profile details or switching tabs between job boards." },
                        { title: "AI-Powered ATS Optimizations", text: "Cross-reference every CV against corporate filters with Gemini feedback." },
                        { title: "A Single Master Tracker", text: "A unified CRM kanban to monitor every job application stage." }
                      ].map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                          <div style={{ padding: '0.2rem', backgroundColor: '#e8f3eb', borderRadius: '50%', color: '#146b31', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Check size={16} strokeWidth={3} />
                          </div>
                          <div>
                            <h4 style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.1rem' }}>{item.title}</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Auth form */}
                  <div className="container-bordered" style={{ padding: '2.5rem', backgroundColor: 'var(--bg-primary)' }}>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
                      {isSignUp ? 'Create an Account' : 'Welcome Back'}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                      {isSignUp ? 'Get started with your unified career profile.' : 'Sign in to access your unified job workspace.'}
                    </p>

                    {authError && (
                      <div className="container-bordered" style={{ padding: '0.75rem 1rem', backgroundColor: '#fff5f5', borderColor: '#ffccd0', color: '#cc0010', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertCircle size={16} />
                        <span>{authError}</span>
                      </div>
                    )}

                    <form onSubmit={handleAuthSubmit}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {isSignUp && (
                          <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                              Full Name
                            </label>
                            <input
                              type="text"
                              placeholder="Alex Mercer"
                              required
                              value={authName}
                              onChange={(e) => setAuthName(e.target.value)}
                              style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.95rem' }}
                            />
                          </div>
                        )}

                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                            Email Address
                          </label>
                          <input
                            type="email"
                            placeholder="enter you email thats it."
                            required
                            value={authEmail}
                            onChange={(e) => setAuthEmail(e.target.value)}
                            style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.95rem' }}
                          />
                        </div>

                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              Password
                            </label>
                            {!isSignUp && (
                              <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: 600, cursor: 'pointer' }}>
                                Forgot Password?
                              </span>
                            )}
                          </div>
                          <div style={{ position: 'relative' }}>
                            <input
                              type={showPassword ? 'text' : 'password'}
                              placeholder="••••••••"
                              required
                              value={authPassword}
                              onChange={(e) => setAuthPassword(e.target.value)}
                              style={{ width: '100%', padding: '0.6rem 2.5rem 0.6rem 0.75rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.95rem' }}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                            >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                          {isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight size={16} />
                        </button>
                      </div>
                    </form>

                    <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
                      <span style={{ padding: '0 0.75rem', textTransform: 'uppercase', fontWeight: 700 }}>Or Continue With</span>
                      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1rem' }}>
                      <button 
                        type="button"
                        onClick={() => login('google')} 
                        className="btn-outline" 
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.85rem', padding: '0.6rem' }}
                      >
                        Google
                      </button>
                      <button 
                        type="button"
                        onClick={() => login('github')} 
                        className="btn-outline" 
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.85rem', padding: '0.6rem' }}
                      >
                        GitHub
                      </button>
                    </div>

                    {/* Skip Option for Guest View */}
                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                      <button
                        type="button"
                        onClick={() => login('guest', 'Guest Student')}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                      >
                        Skip authentication (Continue as Guest)
                      </button>
                    </div>

                    <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                      <strong 
                        style={{ color: 'var(--accent-color)', cursor: 'pointer' }}
                        onClick={() => setIsSignUp(!isSignUp)}
                      >
                        {isSignUp ? 'Sign In' : 'Sign Up'}
                      </strong>
                    </p>
                  </div>

                </div>
              ) : (
                
                /* FULL ACCOUNT PROFILE PORTAL (LOGGED IN) */
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: '3rem', alignItems: 'flex-start' }}>
                  
                  {/* Left Column: Avatar & Personal Info */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* Profile Summary Card */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)', textAlign: 'center', position: 'relative' }}>
                      <button 
                        onClick={startEditingAccount}
                        style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                        title="Edit Account Details"
                      >
                        <Settings size={16} />
                      </button>

                      {/* Mock Avatar */}
                      <div style={{ 
                        width: '72px', 
                        height: '72px', 
                        borderRadius: '50%', 
                        backgroundColor: 'var(--bg-secondary)', 
                        border: '1px solid var(--border-color)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        margin: '0 auto 1.25rem auto',
                        color: 'var(--text-primary)',
                        fontSize: '1.5rem',
                        fontWeight: 500
                      }}>
                        {authSession.name ? authSession.name.split(' ').map(n => n[0]).join('') : 'S'}
                      </div>

                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 400, marginBottom: '0.25rem' }}>
                        {authSession.name}
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                        {authSession.email}
                      </p>

                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-color)', backgroundColor: 'var(--accent-light)', border: '1px solid var(--accent-color)', padding: '0.25rem 0.75rem', borderRadius: '12px' }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'var(--accent-color)' }} />
                        {authSession.status || 'Actively Looking'}
                      </div>

                      <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '1.5rem', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', textAlign: 'left', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ fontWeight: 600 }}>Phone:</span>
                          <span style={{ color: 'var(--text-primary)' }}>{authSession.phone || '416-555-0144'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ fontWeight: 600 }}>Location:</span>
                          <span style={{ color: 'var(--text-primary)' }}>{authSession.location || 'Toronto, ON'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ fontWeight: 600 }}>Target Salary:</span>
                          <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{authSession.minSalary || '$18.00 / hr'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Stats Panel */}
                    <div className="container-bordered" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-primary)' }}>
                      <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                        Application Pulse
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1rem', textAlign: 'center' }}>
                        <div className="container-bordered" style={{ padding: '0.75rem', backgroundColor: 'var(--bg-secondary)' }}>
                          <span style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {jobsList.filter(j => j.isSaved && !j.applicationStatus).length}
                          </span>
                          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '0.2rem', letterSpacing: '0.05em' }}>Saved</p>
                        </div>
                        <div className="container-bordered" style={{ padding: '0.75rem', backgroundColor: 'var(--bg-secondary)' }}>
                          <span style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {jobsList.filter(j => j.applicationStatus && j.applicationStatus !== 'Saved').length}
                          </span>
                          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '0.2rem', letterSpacing: '0.05em' }}>Tracked</p>
                        </div>
                      </div>
                    </div>

                    {/* Billing & Subscriptions Panel */}
                    <div className="container-bordered" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-primary)' }}>
                      <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                        Billing & Subscription
                      </h4>
                      <div style={{ marginBottom: '1.25rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Current Plan</span>
                        <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.1rem' }}>
                          {authSession.subscriptionPlan || 'Free'}
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <button 
                          onClick={async () => {
                            try {
                              const res = await fetch('/api/stripe/checkout', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ planId: 'b2c', email: authSession.email })
                              });
                              const data = await res.json();
                              if (data.url) window.location.href = data.url;
                            } catch (e) { console.error(e); }
                          }}
                          className="btn-primary" 
                          style={{ width: '100%', fontSize: '0.8rem', padding: '10px', borderRadius: '24px' }}
                        >
                          Upgrade to Premium ($9.99/mo)
                        </button>
                        
                        <button 
                          onClick={async () => {
                            try {
                              const res = await fetch('/api/stripe/checkout', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ planId: 'b2b', email: authSession.email })
                              });
                              const data = await res.json();
                              if (data.url) window.location.href = data.url;
                            } catch (e) { console.error(e); }
                          }}
                          className="btn-outline" 
                          style={{ width: '100%', fontSize: '0.8rem', padding: '10px', borderRadius: '24px' }}
                        >
                          Employer Pro ($99.00/mo)
                        </button>
                        
                        {(authSession.subscriptionPlan && authSession.subscriptionPlan !== 'Free') && (
                          <button 
                            onClick={async () => {
                              try {
                                const res = await fetch('/api/stripe/portal', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ sessionId: 'simulated_for_now' })
                                });
                                const data = await res.json();
                                if (data.url) window.location.href = data.url;
                              } catch (e) { console.error(e); }
                            }}
                            className="btn-outline" 
                            style={{ width: '100%', fontSize: '0.8rem', padding: '10px', borderRadius: '24px', marginTop: '0.25rem', color: 'var(--text-secondary)' }}
                          >
                            Manage Subscription
                          </button>
                        )}
                      </div>
                    </div>

                    <button onClick={logout} className="btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--accent-color)', borderColor: 'var(--accent-color)', borderRadius: '24px', padding: '10px' }}>
                      Log Out Account
                    </button>

                  </div>

                  {/* Right Column: Resume & Profile Details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* Resume Upload Summary */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <FileText size={18} color="var(--accent-color)" /> Master Resume Profile
                        </h4>
                        
                        {userProfile && userProfile.isResumeAnalyzed && (
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.25rem 0.6rem', borderRadius: '12px' }}>
                              ATS Score: <strong style={{ color: 'var(--accent-color)' }}>{userProfile.atsScore}/100</strong>
                            </span>
                            <button 
                              onClick={resetProfile} 
                              className="btn-outline" 
                              style={{ padding: '0.25rem 0.5rem', fontSize: '0.7rem', color: 'var(--accent-color)', borderColor: 'var(--accent-color)', borderRadius: '12px' }}
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>

                      {userProfile && userProfile.isResumeAnalyzed ? (
                        <div>
                          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '4px', borderLeft: '3px solid var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', maxLines: 3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical' }}>
                            {userProfile.rawResumeText}
                          </div>
                          
                          <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn-primary" onClick={() => setActiveTab(2)} style={{ fontSize: '0.8rem', padding: '8px 16px', borderRadius: '24px' }}>
                              Refine ATS keywords
                            </button>
                            <button className="btn-outline" onClick={() => generateCustomJobs(userProfile)} style={{ fontSize: '0.8rem', padding: '8px 16px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                              <RefreshCw size={12} /> Refresh AI Jobs
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                            No resume analyzed yet. Optimize your CV with Gemini AI to unlock personalized matching.
                          </p>
                          <button className="btn-primary" onClick={() => setActiveTab(2)} style={{ fontSize: '0.8rem', padding: '8px 16px', borderRadius: '24px' }}>
                            Go to Resume Scanner
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Job Search Preferences */}
                    <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '1.25rem' }}>
                        Career & Job Preferences
                      </h4>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Preferred Sector */}
                        <div>
                          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>
                            Active Target Sector:
                          </label>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {['Tech', 'Retail', 'Customer Service', 'Administration', 'Hospitality', 'General'].map(sect => {
                              const isActive = userProfile ? userProfile.interestSector === sect : sect === 'General';
                              return (
                                <button
                                  key={sect}
                                  onClick={() => toggleInterestSector(sect)}
                                  style={{
                                    fontSize: '0.8rem',
                                    fontWeight: isActive ? 700 : 500,
                                    color: isActive ? 'var(--bg-primary)' : 'var(--text-primary)',
                                    backgroundColor: isActive ? 'var(--accent-color)' : 'var(--bg-secondary)',
                                    border: isActive ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                                    padding: '0.35rem 0.75rem',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    transition: 'all 0.15s ease'
                                  }}
                                >
                                  {sect}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Preferred Location Format */}
                        <div>
                          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>
                            Work Formats:
                          </label>
                          <div style={{ display: 'flex', gap: '1.5rem' }}>
                            {['Remote', 'Hybrid', 'On-site'].map(type => (
                              <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', color: 'var(--text-primary)' }}>
                                <input
                                  type="checkbox"
                                  defaultChecked={true}
                                  style={{ width: '15px', height: '15px', accentColor: 'var(--accent-color)' }}
                                />
                                {type}
                              </label>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Skill Tags Manager */}
                    {userProfile && (
                      <div className="container-bordered" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)' }}>
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '1.25rem' }}>
                          Skills Inventory
                        </h4>
                        
                        <form onSubmit={handleAddSkillTag} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
                          <input
                            type="text"
                            placeholder="Add skill tag (e.g. Photoshop, React Native)"
                            value={newSkillTag}
                            onChange={(e) => setNewSkillTag(e.target.value)}
                            style={{ flex: 1, padding: '0.5rem 0.75rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.85rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                          />
                          <button type="submit" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem', borderRadius: '4px' }}>
                            Add Tag
                          </button>
                        </form>

                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                          {userProfile.parsedSkills.split(',').map((skill, index) => {
                            const trimmed = skill.trim();
                            if (!trimmed) return null;
                            return (
                              <span 
                                key={index} 
                                style={{ 
                                  display: 'inline-flex', 
                                  alignItems: 'center', 
                                  gap: '0.3rem', 
                                  fontSize: '0.8rem', 
                                  fontWeight: 600, 
                                  backgroundColor: 'var(--bg-secondary)', 
                                  border: '1px solid var(--border-color)', 
                                  padding: '0.3rem 0.6rem', 
                                  borderRadius: '12px' 
                                }}
                              >
                                {trimmed}
                                <button 
                                  type="button" 
                                  onClick={() => handleRemoveSkillTag(trimmed)}
                                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 900, padding: '0 0.1rem' }}
                                >
                                  ×
                                </button>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '4rem 2rem', backgroundColor: 'var(--bg-primary)', marginTop: '5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'stretch' : 'flex-start', flexDirection: isMobile ? 'column' : 'row', flexWrap: 'wrap', gap: isMobile ? '1.5rem' : '3rem' }}>
          
          {/* Newsletter Column */}
          <div style={{ position: 'relative', flex: '1.2', minWidth: '260px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 900, marginBottom: '1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Stay Connected</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Join our newsletter for the latest Canadian student updates, ATS-bypass tips, and career guides.
            </p>
            {newsletterSubmitted ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00e676', fontWeight: 700, fontSize: '0.95rem' }}>
                <Check size={18} /> Subscribed successfully! 🇨🇦
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} style={{ position: 'relative', display: 'flex', alignItems: 'center', maxWidth: '320px' }}>
                <input
                  type="email"
                  required
                  placeholder="enter you email thats it."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.8rem 3.5rem 0.8rem 1.2rem',
                    border: '2px solid var(--text-primary)',
                    borderRadius: '50px',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    position: 'absolute',
                    right: '6px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    height: '34px',
                    width: '34px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-color)',
                    color: '#fff',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
                >
                  <Send size={14} />
                </button>
              </form>
            )}
            <div style={{ position: 'absolute', right: '-16px', top: 0, height: '96px', width: '96px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', opacity: 0.05, filter: 'blur(32px)', pointerEvents: 'none' }} />
          </div>

          {/* Links Columns */}
          {[
            {
              label: 'Platform',
              links: [
                { title: 'Home Dashboard', tabId: 0 },
                { title: 'Find Jobs', tabId: 1 },
                { title: 'ATS Scanner', tabId: 2 },
                { title: 'Tracker CRM', tabId: 3 }
              ]
            },
            {
              label: 'Company',
              links: [
                { title: 'About Stujo', tabId: 5 },
                { title: 'Canadian Careers', tabId: 1 },
                { title: 'Contact Support', tabId: 5 },
                { title: 'Student Labor Rights', tabId: 4 }
              ]
            },
            {
              label: 'Resources',
              links: [
                { title: 'Bypass Guides', tabId: 4 },
                { title: 'Help Center', tabId: 5 },
                { title: 'My Account', tabId: 6 },
                { title: 'System Status', isStatus: true }
              ]
            }
          ].map((section, idx) => (
            <div key={idx} style={{ flex: '0.8', minWidth: '150px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>{section.label}</h3>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                {section.links.map((link, linkIdx) => (
                  <span
                    key={linkIdx}
                    onClick={() => {
                      if (link.tabId !== undefined) {
                        setActiveTab(link.tabId);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (link.isStatus) {
                        alert('Stujo Engine Status: 🟢 All systems operational. Connected to Indeed, LinkedIn, Glassdoor, and Workday.');
                      }
                    }}
                    style={{
                      color: 'var(--text-secondary)',
                      cursor: 'pointer',
                      transition: 'color 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    {link.title}
                  </span>
                ))}
              </nav>
            </div>
          ))}

          {/* Socials & Theme Switch Column */}
          <div style={{ position: 'relative', flex: '1.2', minWidth: '260px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Follow Us</h3>
            
            {/* Social Buttons Container */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', position: 'relative' }}>
              {[
                { 
                  name: 'Facebook', 
                  svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>, 
                  tooltip: 'Follow us on Facebook' 
                },
                { 
                  name: 'Twitter', 
                  svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>, 
                  tooltip: 'Follow us on Twitter' 
                },
                { 
                  name: 'Instagram', 
                  svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>, 
                  tooltip: 'Follow us on Instagram' 
                },
                { 
                  name: 'LinkedIn', 
                  svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>, 
                  tooltip: 'Connect with us on LinkedIn' 
                },
                { 
                  name: 'GitHub', 
                  svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>, 
                  tooltip: 'View our GitHub repository' 
                }
              ].map((social) => {
                return (
                  <div key={social.name} style={{ position: 'relative' }}>
                    <button
                      onMouseEnter={() => setHoveredTooltip(social.name)}
                      onMouseLeave={() => setHoveredTooltip(null)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '38px',
                        width: '38px',
                        borderRadius: '50%',
                        border: '2px solid var(--text-primary)',
                        backgroundColor: 'transparent',
                        color: 'var(--text-primary)',
                        cursor: 'pointer',
                        transition: 'transform 0.15s ease, background-color 0.15s ease, color 0.15s ease'
                      }}
                      onMouseEnter={(e) => { 
                        e.currentTarget.style.transform = 'scale(1.08)'; 
                        e.currentTarget.style.backgroundColor = 'var(--text-primary)';
                        e.currentTarget.style.color = 'var(--bg-primary)';
                        setHoveredTooltip(social.name);
                      }}
                      onMouseLeave={(e) => { 
                        e.currentTarget.style.transform = 'scale(1)'; 
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'var(--text-primary)';
                        setHoveredTooltip(null);
                      }}
                    >
                      {social.svg}
                    </button>

                    {hoveredTooltip === social.name && (
                      <div style={{
                        position: 'absolute',
                        bottom: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        marginBottom: '8px',
                        padding: '4px 8px',
                        backgroundColor: 'var(--text-primary)',
                        color: 'var(--bg-primary)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        border: '1.5px solid var(--border-color)',
                        boxShadow: '2px 2px 0px rgba(0,0,0,0.15)',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        zIndex: 100
                      }}>
                        {social.tooltip}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Dark Mode Toggle Switch */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Sun size={18} color={isDarkMode ? 'var(--text-secondary)' : 'var(--accent-color)'} style={{ transition: 'color 0.15s' }} />
              
              {/* Custom Switch Toggle */}
              <div
                onClick={() => setIsDarkMode(!isDarkMode)}
                style={{
                  width: '42px',
                  height: '24px',
                  borderRadius: '12px',
                  backgroundColor: isDarkMode ? 'var(--accent-color)' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '2px',
                  cursor: 'pointer',
                  position: 'relative',
                  border: '2px solid var(--text-primary)',
                  boxShadow: '2px 2px 0px rgba(0,0,0,0.15)',
                  transition: 'background-color 0.2s ease'
                }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1.5px solid #000',
                  transform: isDarkMode ? 'translateX(18px)' : 'translateX(0px)',
                  transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }} />
              </div>

              <Moon size={18} color={isDarkMode ? 'var(--accent-color)' : 'var(--text-secondary)'} style={{ transition: 'color 0.15s' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>

          </div>

        </div>

        {/* Bottom Credits Footer Row */}
        <div style={{
          maxWidth: '1200px',
          margin: '3.5rem auto 0 auto',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <span>© 2026 Stujo Inc. All rights reserved. Built for Canadian students.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.15s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>Privacy Policy</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.15s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>Terms of Service</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.15s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>Cookie Settings</span>
          </div>
        </div>
      </footer>

      {/* JOB DETAIL DIALOG */}
      {selectedJob && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(2px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          padding: '2rem'
        }} onClick={() => setSelectedJob(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="container-bordered"
            style={{
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: 'var(--bg-primary)',
              padding: '2.5rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {selectedJob.company}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400, marginTop: '0.25rem' }}>
                  {selectedJob.title}
                </h3>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  <span>{selectedJob.location}</span> • <span>{selectedJob.type}</span> • <span>{selectedJob.salary}</span>
                </div>
              </div>
              
              <button
                onClick={() => setSelectedJob(null)}
                className="btn-outline"
                style={{
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderRadius: '24px'
                }}
              >
                Close
              </button>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                Job Description
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {selectedJob.description}
              </p>
            </div>

            {selectedJob.requirements && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                  Requirements
                </h4>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                  {selectedJob.requirements}
                </div>
              </div>
            )}

            {/* Direct application bypass info */}
            {selectedJob.isAtsFree && (
              <div className="container-bordered" style={{ padding: '1.25rem', backgroundColor: 'var(--accent-light)', borderColor: 'var(--accent-color)', color: 'var(--accent-color)', marginBottom: '1.5rem', borderRadius: '4px' }}>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                  🚀 ATS-Bypass Instructions
                </h4>
                <p style={{ fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                  {selectedJob.atsFreeReason}
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Outreach Route:</span>
                  <a
                    href={selectedJob.applicationLink.includes('@') ? `mailto:${selectedJob.applicationLink}?subject=Student Application: ${selectedJob.title}` : selectedJob.applicationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{
                      fontSize: '0.75rem',
                      padding: '6px 14px',
                      borderRadius: '16px',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Mail size={12} /> Apply Directly ({selectedJob.applicationLink})
                  </a>
                </div>
              </div>
            )}

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <button
                  className="btn-outline"
                  onClick={() => {
                    toggleSaveJob(selectedJob.id);
                    setSelectedJob(prev => ({ ...prev, isSaved: !prev.isSaved }));
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', borderRadius: '24px' }}
                >
                  <Heart size={14} fill={selectedJob.isSaved ? 'var(--accent-color)' : 'none'} color={selectedJob.isSaved ? 'var(--accent-color)' : 'currentColor'} />
                  {selectedJob.isSaved ? 'Saved' : 'Save Job'}
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Update Status:
                </span>
                <select
                  value={selectedJob.applicationStatus || ''}
                  onChange={(e) => {
                    const status = e.target.value || null;
                    updateJobApplicationStatus(selectedJob.id, status);
                    setSelectedJob(prev => ({ ...prev, applicationStatus: status }));
                  }}
                  style={{
                    fontSize: '0.8rem',
                    padding: '4px 8px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    backgroundColor: 'transparent',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="">Not Tracked</option>
                  <option value="Saved">Saved</option>
                  <option value="Applied">Applied</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offered">Offered</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

          </motion.div>
        </div>
      )}

      {/* EDIT ACCOUNT PROFILE DIALOG */}
      {isEditingAccount && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(2px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1001,
          padding: '2rem'
        }} onClick={() => setIsEditingAccount(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="container-bordered"
            style={{
              maxWidth: '480px',
              width: '100%',
              backgroundColor: 'var(--bg-primary)',
              padding: '2.5rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 400, marginBottom: '1.5rem' }}>
              Edit Account Settings
            </h3>
            
            <form onSubmit={saveAccountChanges}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={accountForm.name}
                    onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={accountForm.email}
                    onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={accountForm.phone}
                    onChange={(e) => setAccountForm({ ...accountForm, phone: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Location (City, Province)
                  </label>
                  <input
                    type="text"
                    value={accountForm.location}
                    onChange={(e) => setAccountForm({ ...accountForm, location: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Job Search Status
                  </label>
                  <select
                    value={accountForm.status}
                    onChange={(e) => setAccountForm({ ...accountForm, status: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', fontWeight: 600, backgroundColor: 'transparent', color: 'var(--text-primary)', cursor: 'pointer' }}
                  >
                    <option value="Actively Looking">Actively Looking</option>
                    <option value="Open to Offers">Open to Offers</option>
                    <option value="Not Looking">Not Looking</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>
                    Minimum Desired Salary:
                  </label>
                  <input
                    type="text"
                    value={accountForm.minSalary}
                    onChange={(e) => setAccountForm({ ...accountForm, minSalary: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontSize: '0.9rem', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                  <button type="button" className="btn-outline" onClick={() => setIsEditingAccount(false)} style={{ borderRadius: '24px' }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" style={{ borderRadius: '24px' }}>
                    Save Changes
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Custom Circular Cursor (Desktop Only) */}
      {isDesktop && cursorVisible && (
        <div
          className={`editorial-cursor ${isHoveringInteractive ? 'hovering' : ''}`}
          style={{
            position: 'fixed',
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
          }}
        />
      )}

    </div>
  );
}
