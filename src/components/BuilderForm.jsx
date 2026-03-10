import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const BuilderForm = ({ data, onChange }) => {
  
  const updatePersonalInfo = (field, value) => {
    onChange({ ...data, personalInfo: { ...data.personalInfo, [field]: value } });
  };

  const updateSummary = (value) => {
    onChange({ ...data, summary: value });
  };

  // Generic list updater
  const updateList = (listName, index, field, value) => {
    const newList = [...data[listName]];
    newList[index] = { ...newList[index], [field]: value };
    onChange({ ...data, [listName]: newList });
  };

  const addItem = (listName, defaultItem) => {
    onChange({ ...data, [listName]: [...data[listName], defaultItem] });
  };

  const removeItem = (listName, index) => {
    const newList = data[listName].filter((_, i) => i !== index);
    onChange({ ...data, [listName]: newList });
  };

  const updateSkill = (index, value) => {
    const newSkills = [...data.skills];
    newSkills[index] = value;
    onChange({ ...data, skills: newSkills });
  };

  const addSkill = () => {
    onChange({ ...data, skills: [...data.skills, ''] });
  };

  const removeSkill = (index) => {
    const newSkills = data.skills.filter((_, i) => i !== index);
    onChange({ ...data, skills: newSkills });
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Personal Info */}
      <section>
        <h3 className="text-lg font-semibold text-primary-700 border-b border-slate-200 pb-2 mb-4">Personal Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input type="text" className="w-full rounded-md border-slate-300 shadow-sm border p-2 focus:border-primary-500 focus:ring-primary-500" value={data.personalInfo.fullName} onChange={(e) => updatePersonalInfo('fullName', e.target.value)} placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth (DDMMYYYY)</label>
            <input type="text" className="w-full rounded-md border-slate-300 shadow-sm border p-2 focus:border-primary-500 focus:ring-primary-500" value={data.personalInfo.dob} onChange={(e) => updatePersonalInfo('dob', e.target.value)} placeholder="01011990" />
            <p className="text-xs text-slate-500 mt-1">Required for PDF password</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" className="w-full rounded-md border-slate-300 shadow-sm border p-2 focus:border-primary-500 focus:ring-primary-500" value={data.personalInfo.email} onChange={(e) => updatePersonalInfo('email', e.target.value)} placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input type="tel" className="w-full rounded-md border-slate-300 shadow-sm border p-2 focus:border-primary-500 focus:ring-primary-500" value={data.personalInfo.phone} onChange={(e) => updatePersonalInfo('phone', e.target.value)} placeholder="+1 234 567 890" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
            <input type="text" className="w-full rounded-md border-slate-300 shadow-sm border p-2 focus:border-primary-500 focus:ring-primary-500" value={data.personalInfo.address} onChange={(e) => updatePersonalInfo('address', e.target.value)} placeholder="New York, NY" />
          </div>
        </div>
      </section>

      {/* Professional Summary */}
      <section>
        <h3 className="text-lg font-semibold text-primary-700 border-b border-slate-200 pb-2 mb-4">Professional Summary</h3>
        <textarea 
          rows="4" 
          className="w-full rounded-md border-slate-300 shadow-sm border p-2 focus:border-primary-500 focus:ring-primary-500" 
          value={data.summary} 
          onChange={(e) => updateSummary(e.target.value)} 
          placeholder="A brief summary of your professional background and goals..."
        />
      </section>

      {/* Experience */}
      <section>
        <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-4">
          <h3 className="text-lg font-semibold text-primary-700">Experience</h3>
          <button onClick={() => addItem('experience', { company: '', position: '', startDate: '', endDate: '', description: '' })} className="text-sm flex items-center gap-1 text-primary-600 hover:text-primary-800">
            <Plus size={16} /> Add Experience
          </button>
        </div>
        
        {data.experience.map((exp, index) => (
          <div key={index} className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-lg relative">
            <button onClick={() => removeItem('experience', index)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500">
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                <input type="text" className="w-full rounded-md border p-2" value={exp.company} onChange={(e) => updateList('experience', index, 'company', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                <input type="text" className="w-full rounded-md border p-2" value={exp.position} onChange={(e) => updateList('experience', index, 'position', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                <input type="text" className="w-full rounded-md border p-2" placeholder="Jan 2020" value={exp.startDate} onChange={(e) => updateList('experience', index, 'startDate', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                <input type="text" className="w-full rounded-md border p-2" placeholder="Present" value={exp.endDate} onChange={(e) => updateList('experience', index, 'endDate', e.target.value)} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea rows="3" className="w-full rounded-md border p-2" value={exp.description} onChange={(e) => updateList('experience', index, 'description', e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        {data.experience.length === 0 && <p className="text-sm text-slate-500 italic">No experience added.</p>}
      </section>

      {/* Education */}
      <section>
        <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-4">
          <h3 className="text-lg font-semibold text-primary-700">Education</h3>
          <button onClick={() => addItem('education', { school: '', degree: '', year: '' })} className="text-sm flex items-center gap-1 text-primary-600 hover:text-primary-800">
            <Plus size={16} /> Add Education
          </button>
        </div>
        
        {data.education.map((edu, index) => (
          <div key={index} className="mb-4 p-4 bg-slate-50 border border-slate-200 rounded-lg relative flex items-center gap-4 pr-12">
            <button onClick={() => removeItem('education', index)} className="absolute top-1/2 -translate-y-1/2 right-4 text-slate-400 hover:text-red-500">
              <Trash2 size={18} />
            </button>
            <input type="text" className="flex-1 rounded-md border p-2" placeholder="School/University" value={edu.school} onChange={(e) => updateList('education', index, 'school', e.target.value)} />
            <input type="text" className="flex-1 rounded-md border p-2" placeholder="Degree" value={edu.degree} onChange={(e) => updateList('education', index, 'degree', e.target.value)} />
            <input type="text" className="w-24 rounded-md border p-2" placeholder="Year" value={edu.year} onChange={(e) => updateList('education', index, 'year', e.target.value)} />
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-4">
          <h3 className="text-lg font-semibold text-primary-700">Skills</h3>
          <button onClick={addSkill} className="text-sm flex items-center gap-1 text-primary-600 hover:text-primary-800">
            <Plus size={16} /> Add Skill
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {data.skills.map((skill, index) => (
            <div key={index} className="flex relative">
              <input type="text" className="w-full rounded-md border p-2 pr-8" placeholder="Skill" value={skill} onChange={(e) => updateSkill(index, e.target.value)} />
              <button onClick={() => removeSkill(index)} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default BuilderForm;
