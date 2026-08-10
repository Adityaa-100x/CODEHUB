import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { toast } from 'sonner';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address.');
      return;
    }
    setSent(true);
    toast.success('Password reset link sent to your inbox!');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-6 max-w-md mx-auto text-gray-900 dark:text-gray-100 font-sans">
      <div className="w-full bg-white dark:bg-black p-8 rounded-3xl border border-gray-200 dark:border-white/10 shadow-xl space-y-6">
        <Link to="/signin" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-black dark:hover:text-white transition">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sign In</span>
        </Link>

        <div>
          <h3 className="text-2xl font-extrabold tracking-tight">Reset Password</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Enter your email and we'll send you instructions to reset your password.
          </p>
        </div>

        {sent ? (
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm text-center space-y-2">
            <p className="font-bold text-gray-900 dark:text-white">Email Dispatched!</p>
            <p className="text-xs text-gray-500">Check your inbox for <strong>{email}</strong> and follow the link.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Registered Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@codehub.io"
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 focus:border-black dark:focus:border-white rounded-full pl-10 pr-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-full bg-black text-white dark:bg-black dark:text-white dark:border dark:border-gray-800 font-semibold text-sm hover:scale-105 active:scale-95 shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Recovery Email</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
