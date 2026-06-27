import { ScreenWrapper } from '../components/ScreenWrapper';
import { useState } from 'react';

export function RequestHelp() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <ScreenWrapper title="Request Help">
        <div className="bg-surface p-8 rounded-3xl border border-light-gray text-center mt-12">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Submitted</h2>
          <p className="text-gray-500 mb-8">Our team will review your request and get back to you within 24-48 hours.</p>
          <button 
            onClick={() => setSuccess(false)}
            className="w-full bg-gray-100 text-gray-700 font-bold py-4 rounded-2xl active:scale-95 transition-transform"
          >
            Submit Another Request
          </button>
        </div>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper title="Request Help">
      <div className="bg-surface p-6 rounded-3xl border border-light-gray">
        <p className="text-gray-500 text-sm mb-6">Please fill out this form to request assistance. All information is kept strictly confidential.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Assistance Type</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
              <option>Medical Support</option>
              <option>Education / Scholarship</option>
              <option>Food / Ration</option>
              <option>Financial Emergency</option>
              <option>Other</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
            <input required type="text" placeholder="Enter your full name" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Phone Number</label>
            <input required type="tel" placeholder="Enter contact number" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Description</label>
            <textarea required rows={4} placeholder="Please describe your situation in detail..." className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"></textarea>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all mt-4 flex justify-center items-center"
          >
            {loading ? <span className="animate-pulse">Submitting...</span> : 'Submit Request'}
          </button>
        </form>
      </div>
    </ScreenWrapper>
  );
}
