import React, { useState, useEffect } from 'react';
import { Trash2, Edit, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const AdminPage = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

   const navigate = useNavigate(); 

  const handleEdit = (id) => {
    navigate(`/?id=${id}`);
  };

  const fetchResumes = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/resumes');
      const data = await res.json();
      setResumes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    try {
      const res = await fetch(`http://localhost:3000/api/resumes/${id}`, { method: 'DELETE' });
      if (res.ok) fetchResumes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800">Admin Dashboard</h2>
        <button onClick={fetchResumes} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors text-sm font-medium">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-12 text-slate-400">Loading entries...</div>
      ) : resumes.length === 0 ? (
        <div className="text-center p-12 bg-slate-50 border border-slate-200 border-dashed rounded-lg text-slate-500">
          No resume entries found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-600">
                <th className="py-3 px-4 font-semibold text-sm w-1/4">Name</th>
                <th className="py-3 px-4 font-semibold text-sm w-1/4">Email</th>
                <th className="py-3 px-4 font-semibold text-sm w-1/4">Submission Date</th>
                <th className="py-3 px-4 font-semibold text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {resumes.map((resume) => (
                <tr key={resume.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-800">
                    {resume.personalInfo?.fullName || 'Untitled'}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {resume.personalInfo?.email || '-'}
                  </td>
                  <td className="py-3 px-4 text-slate-500 text-sm">
                    {new Date(resume.createdAt).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex justify-end gap-2">
                      {/* <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors" title="Edit">
                        <Edit size={16} />
                      </button> */}
                      <button
                        onClick={() => handleEdit(resume.id)}
                        className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(resume.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
