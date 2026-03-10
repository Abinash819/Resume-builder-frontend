import React, { useState, useEffect } from 'react';
import BuilderForm from '../components/BuilderForm';
import ResumePreview from '../components/ResumePreview';

const initialData = {
  personalInfo: { fullName: '', email: '', phone: '', address: '', dob: '', linkedin: '' },
  summary: '',
  experience: [],
  education: [],
  skills: [''],
};

const BuilderPage = () => {
  const [resumeData, setResumeData] = useState(initialData);
  const [isExpired, setIsExpired] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);

  useEffect(() => {
    // Check backend status
    const checkStatus = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/status');
        const data = await response.json();
        setIsExpired(data.isExpired);
        setTimeRemaining(data.timeRemaining);
      } catch (error) {
        console.error('Failed to fetch status:', error);
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 30000); // check every 30s
    return () => clearInterval(interval);
  }, []);

  // Auto-save logic to backend
  useEffect(() => {
    const saveToBackend = async () => {
      // Avoid saving empty records instantly
      if (!resumeData.personalInfo.fullName && !resumeData.summary) return;
      
      try {
        await fetch('http://localhost:3000/api/resumes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(resumeData)
        });
      } catch (err) {
        console.error('Failed to auto-save:', err);
      }
    };
    
    // Debounce save to not overwhelm
    const timer = setTimeout(saveToBackend, 2000);
    return () => clearTimeout(timer);
  }, [resumeData]);

  if (isExpired) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="bg-red-50 text-red-600 p-8 rounded-xl border border-red-200 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p>Resume submission time has expired.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6 print:h-auto print:block">
      {/* Form Editor Pane */}
      <div className="w-full lg:w-1/2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-y-auto p-6 scrollbar-thin print:hidden">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">Edit Resume</h2>
          {timeRemaining !== null && (
             <span className="text-sm font-medium px-3 py-1 bg-amber-100 text-amber-800 rounded-full">
               {Math.ceil(timeRemaining / 60000)} mins remaining
             </span>
          )}
        </div>
        <BuilderForm data={resumeData} onChange={setResumeData} />
      </div>
      
      {/* Live Preview Pane */}
      <div className="w-full lg:w-1/2 bg-slate-200 rounded-xl overflow-y-auto flex justify-center p-6 border border-slate-300 print:w-full print:bg-transparent print:border-none print:p-0 print:overflow-visible">
        <ResumePreview data={resumeData} />
      </div>
    </div>
  );
};

export default BuilderPage;
