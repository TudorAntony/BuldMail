import { useState } from 'react';
import axios from 'axios';

export default function MailForm() {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [recipients, setRecipients] = useState('');
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const recipientList = recipients
      .split(',')
      .map((email) => email.trim())
      .filter((email) => email.length > 0);

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/mail/send`, {
        subject,
        body,
        recipients: recipientList,
      });
      setStatus('success');
      setMessage(res.data.message);
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || 'Something went wrong.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Send Bulk Mail</h2>
        <p className="text-sm text-slate-500 mb-6">Compose once, send to everyone at once.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              placeholder="e.g. Weekly newsletter"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email body</label>
            <textarea
              placeholder="Write your message here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={6}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Recipients</label>
            <input
              type="text"
              placeholder="one@example.com, two@example.com"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-xs text-slate-400 mt-1">Separate multiple addresses with commas</p>
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-2.5 rounded-lg transition-colors"
          >
            {status === 'sending' ? 'Sending...' : 'Send'}
          </button>

          {status === 'success' && (
            <div className="rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm px-3 py-2">
              {message}
            </div>
          )}
          {status === 'error' && (
            <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2">
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}