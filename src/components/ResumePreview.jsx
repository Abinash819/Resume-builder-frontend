import React, { useRef, useState } from 'react';
import { Download, Printer, Mail, Share2, Lock } from 'lucide-react';

const ResumePreview = ({ data }) => {
  const resumeRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [passwordDisplay, setPasswordDisplay] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  const generatePDF = async () => {
    const userNameStr = (data.personalInfo.fullName || 'User').replace(/\s+/g, '');
    const dobStr = data.personalInfo.dob || '00000000'; // Default dob if missing

    setDownloading(true);
    try {
      // In a real sophisticated app, we would send HTML to puppeteer.
      // Here we send the JSON data to our basic pdf-lib endpoint.
      const response = await fetch('http://localhost:3000/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: userNameStr,
          dob: dobStr,
          resumeData: data
        })
      });

      if (!response.ok) throw new Error('PDF Generation failed');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `resume_${userNameStr}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setPasswordDisplay(`${userNameStr}-${dobStr}`);
    } catch (error) {
      console.error(error);
      alert('Failed to generate PDF. Make sure backend is running.');
    } finally {
      setDownloading(false);
    }
  };

  const handleEmail = async () => {
    const email = prompt("Enter the email address to send this resume to:");
    if (!email) return;

    const userNameStr = (data.personalInfo.fullName || 'User').replace(/\s+/g, '');
    const dobStr = data.personalInfo.dob || '00000000';

    try {
      const response = await fetch('http://localhost:3000/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, userName: userNameStr, dob: dobStr, resumeData: data })
      });
      const result = await response.json();
      if (response.ok) {
        alert(result.message);
      } else {
        alert(result.error || 'Failed to send email');
      }
    } catch (err) {
      alert('Network error while trying to send email');
    }
  };

  const handleWhatsApp = async () => {
    const phone = prompt("Enter the WhatsApp number (with country code):");
    if (!phone) return;

    const userNameStr = (data.personalInfo.fullName || 'User').replace(/\s+/g, '');
    const dobStr = data.personalInfo.dob || '00000000';

    try {
      const response = await fetch('http://localhost:3000/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, userName: userNameStr, dob: dobStr, resumeData: data })
      });
      const result = await response.json();
      if (response.ok) {
        alert(result.message);
      } else {
        alert(result.error || 'Failed to send WhatsApp message');
      }
    } catch (err) {
      alert('Network error while trying to send WhatsApp message');
    }
  };

  return (
    <div className="flex flex-col w-full items-center">
      {/* Action Bar */}
      <div className="flex flex-wrap gap-2 mb-6 w-full max-w-[210mm] justify-end print:hidden">
        <button onClick={handlePrint} className="flex items-center gap-2 bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
          <Printer size={16} /> Print
        </button>
        <button onClick={generatePDF} disabled={downloading} className="flex items-center gap-2 bg-primary-600 text-white hover:bg-primary-700 px-3 py-1.5 rounded-md text-sm font-medium shadow-sm disabled:opacity-50">
          <Download size={16} /> {downloading ? 'Processing...' : 'Download PDF'}
        </button>
        <button onClick={handleEmail} className="flex items-center gap-2 bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
          <Mail size={16} /> Email
        </button>
        <button onClick={handleWhatsApp} className="flex items-center gap-2 bg-green-600 text-white hover:bg-green-700 px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
          <Share2 size={16} /> WhatsApp
        </button>
      </div>

      {passwordDisplay && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3 w-full max-w-[210mm]">
          <Lock className="text-amber-600 mt-0.5 shrink-0" size={20} />
          <div>
            <h4 className="font-semibold text-amber-800">Your PDF is securely locked</h4>
            <p className="text-amber-700 text-sm mt-1">
              Resume Password format: <strong>UserName-DOB</strong><br />
              Use this password to open your resume: <code className="bg-amber-100 px-2 py-0.5 rounded text-amber-900 font-mono font-bold select-all">{passwordDisplay}</code>
            </p>
          </div>
        </div>
      )}

      {/* Actual A4 Resume Preview */}
      <div 
        ref={resumeRef}
        className="w-[210mm] min-h-[297mm] bg-white shadow-xl p-10 print:shadow-none print:p-0 mx-auto font-serif text-slate-800 print:w-full print:min-h-0 shrink-0"
      >
        {/* Header Section */}
        <header className="border-b-2 border-slate-800 pb-4 mb-6 text-center">
          <h1 className="text-4xl font-bold uppercase tracking-wide mb-2">
            {data.personalInfo.fullName || 'YOUR NAME'}
          </h1>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-600 print:text-slate-800">
            {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
            {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
            {data.personalInfo.linkedin && <span>• {data.personalInfo.linkedin}</span>}
            {data.personalInfo.address && <span>• {data.personalInfo.address}</span>}
          </div>
        </header>

        {/* Summary */}
        {data.summary && (
          <section className="mb-6">
            <h2 className="text-lg font-bold uppercase tracking-wider text-slate-800 mb-2 border-b border-slate-300 pb-1">Professional Summary</h2>
            <p className="text-sm leading-relaxed">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-lg font-bold uppercase tracking-wider text-slate-800 mb-3 border-b border-slate-300 pb-1">Experience</h2>
            <div className="space-y-4">
              {data.experience.map((exp, idx) => (
                <div key={idx} className="print:break-inside-avoid">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-800">{exp.position}</h3>
                    <span className="text-sm font-medium text-slate-600 print:text-slate-800">{exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-700 mb-1">{exp.company}</div>
                  <p className="text-sm leading-relaxed text-slate-600 print:text-black">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-lg font-bold uppercase tracking-wider text-slate-800 mb-3 border-b border-slate-300 pb-1">Education</h2>
            <div className="space-y-3">
              {data.education.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-baseline print:break-inside-avoid">
                  <div>
                    <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                    <div className="text-sm text-slate-700">{edu.school}</div>
                  </div>
                  <span className="text-sm font-medium text-slate-600 print:text-slate-800">{edu.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {data.skills.filter(s => s.trim() !== '').length > 0 && (
          <section className="mb-6 print:break-inside-avoid">
            <h2 className="text-lg font-bold uppercase tracking-wider text-slate-800 mb-3 border-b border-slate-300 pb-1">Skills</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {data.skills.filter(s => s.trim() !== '').map((skill, idx) => (
                <span key={idx} className="flex items-center before:content-['•'] before:mr-2 before:text-slate-400">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default ResumePreview;
