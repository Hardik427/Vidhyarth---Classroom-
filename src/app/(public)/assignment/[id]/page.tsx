'use client';

import { useEffect, useState } from 'react';
import { useRouter,useParams } from 'next/navigation';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
}

export default function AssignmentPage() {
  const { id } = useParams();
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const res = await fetch(`/api/assignments/${id}`);
        if (res.ok) {
          const data = await res.json();
          setAssignment(data);
        }
      } catch (err) {
        console.error('Error fetching assignment:', err);
      }
    };
    if (id) fetchAssignment();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setErrorMsg('Please select a file to upload.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`/api/assignments/${id}/submit`, {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        setStatus('success');
        router.push('/')
      } else {
        const data = await res.json();
        setErrorMsg(data.error || 'Submission failed');
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Something went wrong.');
      setStatus('error');
    }
  };

  if (!assignment) {
    return (
      <section className="min-h-screen bg-sky-50 dark:bg-slate-900 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-300">Loading assignment...</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-sky-50 dark:bg-slate-900 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6 sm:p-8 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-emerald-700 dark:text-emerald-300">
          {assignment.title}
        </h1>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
          {assignment.description || 'No description provided.'}
        </p>

        <div>
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Due Date:{' '}
            <span className="text-gray-800 dark:text-white">
              {new Date(assignment.dueDate).toLocaleDateString()}
            </span>
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Upload Assignment File (PDF or DOC)
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-2 block w-full text-sm text-gray-600 dark:text-gray-200 bg-sky-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md px-3 py-2 focus:outline-none"
            />
          </label>

          {errorMsg && <p className="text-red-600 text-sm">{errorMsg}</p>}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-md font-medium disabled:opacity-50"
          >
            {status === 'submitting' ? 'Submitting...' : 'Submit Assignment'}
          </button>

          {status === 'success' && (
            <p className="text-green-600 text-sm mt-2">Assignment submitted successfully!</p>
          )}
        </form>
      </div>
    </section>
  );
}
