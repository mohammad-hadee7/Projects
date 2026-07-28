'use client';

import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth, googleProvider } from '../../lib/firebase';
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';
import { defaultJobs } from '../data/defaultJobs';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [activeTab, setActiveTab] = useState(0);
  const [userProfile, setUserProfile] = useState(null);
  const [jobsList, setJobsList] = useState([]);
  const [authSession, setAuthSession] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingJobs, setIsGeneratingJobs] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // Initialize state from localStorage on client side
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('stujo_profile');
      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile));
      }

      const storedJobs = localStorage.getItem('stujo_jobs');
      if (storedJobs) {
        setJobsList(JSON.parse(storedJobs));
      } else {
        setJobsList(defaultJobs);
      }
    } catch (e) {
      console.error("Error reading localStorage", e);
      setJobsList(defaultJobs);
    }
  }, []);

  // Sync session with Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setAuthSession({
          name: firebaseUser.displayName,
          email: firebaseUser.email,
          image: firebaseUser.photoURL,
          location: "Toronto, ON",
          phone: "416-555-0144",
          status: "Actively Looking",
          preferredSectors: ["General"],
          preferredTypes: ["Remote", "Hybrid"],
          minSalary: "$18.00 / hr"
        });
        
        if (!userProfile) {
          const storedProfile = localStorage.getItem('stujo_profile');
          if (!storedProfile) {
            const profile = {
              name: firebaseUser.displayName,
              email: firebaseUser.email,
              education: "High School / College",
              rawResumeText: "",
              parsedSkills: "Communication, Teamwork",
              interestSector: "General",
              isResumeAnalyzed: false,
              resumeFeedback: "Upload your resume to calculate your ATS compatibility score and get improvement tips.",
              matchedSectors: "General",
              atsScore: 0,
              strengths: []
            };
            saveProfile(profile);
          }
        }
      } else {
        setAuthSession(null);
      }
    });

    return () => unsubscribe();
  }, [userProfile]);

  // Sync profile to localStorage
  const saveProfile = (profile) => {
    setUserProfile(profile);
    if (profile) {
      localStorage.setItem('stujo_profile', JSON.stringify(profile));
      
      // Auto-update or auto-create session from profile details
      if (!authSession && auth.currentUser) {
        const newSession = { name: profile.name, email: profile.email || auth.currentUser.email, location: "Calgary, AB", phone: "403-555-0199", status: "Actively Looking", subscriptionPlan: "Free" };
        setAuthSession(newSession);
      }
    } else {
      localStorage.removeItem('stujo_profile');
    }
  };

  // Sync jobs to localStorage
  const saveJobsList = (jobs) => {
    setJobsList(jobs);
    localStorage.setItem('stujo_jobs', JSON.stringify(jobs));
  };

  // Sign In
  const login = async (provider = 'google') => {
    try {
      if (typeof window !== 'undefined' && window.grecaptcha && window.grecaptcha.enterprise) {
        window.grecaptcha.enterprise.ready(async () => {
          try {
            const token = await window.grecaptcha.enterprise.execute('6Lf9DCktAAAAACZNIU7xYDCIkiGDsK5KYWgT76eq', {action: 'LOGIN'});
            console.log("reCAPTCHA token generated, verifying...");

            // Verify token on our backend API
            const verifyRes = await fetch('/api/verify-recaptcha', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token, action: 'LOGIN' })
            });
            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              if (provider === 'google') {
                await signInWithPopup(auth, googleProvider);
              }
            } else {
              console.error("reCAPTCHA validation failed:", verifyData.message);
              setErrorMsg("Security check failed. Please try again.");
            }
          } catch(e) {
            console.error("reCAPTCHA execution error:", e);
            // Fallback to login if captcha fails to execute
            if (provider === 'google') {
              await signInWithPopup(auth, googleProvider);
            }
          }
        });
      } else {
        // Fallback if reCAPTCHA script didn't load
        if (provider === 'google') {
          await signInWithPopup(auth, googleProvider);
        }
      }
    } catch (error) {
      console.error("Firebase Login Error", error);
      setErrorMsg("Failed to sign in. Please try again.");
    }
  };

  // Sign Out
  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      saveProfile(null);
      saveJobsList(defaultJobs);
      setErrorMsg(null);
      setActiveTab(0);
    } catch (error) {
      console.error("Firebase Logout Error", error);
    }
  };

  // Reset profile data but keep session
  const resetProfile = () => {
    saveProfile(null);
    saveJobsList(defaultJobs);
    setErrorMsg(null);
  };

  // Parse resume using server route
  const parseResumeText = async (text) => {
    if (!text || text.trim() === '') {
      setErrorMsg("Resume text cannot be empty.");
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeText: text }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Failed to parse resume');
      }

      const data = await res.json();
      
      const newProfile = {
        name: data.name || "Canadian Student",
        email: data.email || "",
        education: data.education || "Student",
        rawResumeText: text,
        parsedSkills: data.skills ? data.skills.join(", ") : "Communication, Eagerness to Learn",
        interestSector: data.targetSectors ? data.targetSectors[0] : "General",
        isResumeAnalyzed: true,
        resumeFeedback: data.atsFeedback || "Keep resume format clean to avoid ATS screenouts.",
        matchedSectors: data.targetSectors ? data.targetSectors.join(", ") : "General",
        atsScore: data.atsScore || 65,
        strengths: data.strengths || []
      };

      saveProfile(newProfile);
      
      // Auto-update current active session details
      if (authSession) {
        setAuthSession({
          ...authSession,
          name: newProfile.name,
          email: newProfile.email || authSession.email
        });
      }

      // Auto-trigger custom job generation
      await generateCustomJobs(newProfile);
    } catch (e) {
      console.error(e);
      setErrorMsg(e.message || "An unexpected error occurred during resume scanning.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Generate customized jobs based on profile
  const generateCustomJobs = async (profile) => {
    if (!profile) return;
    setIsGeneratingJobs(true);
    
    try {
      const res = await fetch('/api/generate-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profile }),
      });

      if (!res.ok) {
        throw new Error('Failed to generate customized jobs');
      }

      const data = await res.json();
      
      // Format response jobs
      const newCustomJobs = (data.jobs || []).map((generated, index) => ({
        id: `ai_job_${Date.now()}_${index}`,
        title: generated.title,
        company: generated.company,
        location: generated.location,
        type: generated.type,
        sector: generated.sector,
        description: generated.description,
        requirements: Array.isArray(generated.requirements) ? generated.requirements.join("\n- ") : generated.requirements,
        isAtsFree: generated.isAtsFree ?? true,
        atsFreeReason: generated.atsFreeReason,
        applicationLink: generated.applicationLink,
        salary: generated.salary,
        searchMatchReason: generated.searchMatchReason
      }));

      // Merge custom jobs with defaults, avoiding duplicates by title + company
      const defaultIds = defaultJobs.map(j => j.id);
      const customOnly = jobsList.filter(j => !defaultIds.includes(j.id));
      
      // Keep only unique custom jobs based on title and company
      const allCustom = [...customOnly, ...newCustomJobs];
      const uniqueCustom = [];
      const seen = new Set();
      for (const j of allCustom) {
        const key = `${j.title.toLowerCase()}_${j.company.toLowerCase()}`;
        if (!seen.has(key)) {
          seen.add(key);
          uniqueCustom.push(j);
        }
      }

      saveJobsList([...defaultJobs, ...uniqueCustom]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingJobs(false);
    }
  };

  // Toggle Saved Status
  const toggleSaveJob = (jobId) => {
    const updated = jobsList.map(j => {
      if (j.id === jobId) {
        return { ...j, isSaved: !j.isSaved };
      }
      return j;
    });
    saveJobsList(updated);
  };

  // Update Application Status
  const updateJobApplicationStatus = (jobId, status) => {
    const updated = jobsList.map(j => {
      if (j.id === jobId) {
        return { ...j, applicationStatus: status };
      }
      return j;
    });
    saveJobsList(updated);
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      userProfile,
      setUserProfile: saveProfile,
      jobsList,
      setJobsList: saveJobsList,
      authSession,
      setAuthSession,
      isAnalyzing,
      isGeneratingJobs,
      errorMsg,
      setErrorMsg,
      parseResumeText,
      generateCustomJobs,
      resetProfile,
      toggleSaveJob,
      updateJobApplicationStatus,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
