import React, { useEffect, useState } from 'react';

/**
 * A component meant to be lazy-loaded to simulate fetching data and React.lazy / Suspense usage.
 */
export default function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simulate network delay
    const timer = setTimeout(() => {
      setUser({
        name: 'Jane Doe',
        role: 'Senior Developer',
        email: 'jane.doe@example.com',
        avatar: 'https://i.pravatar.cc/150?u=jane'
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Throw a simulated error if a global variable is true to demonstrate Error Boundary
  if (window.throwSimulatedError) {
    throw new Error('Simulated rendering error triggered by user!');
  }

  if (!user) {
    return (
      <div className="animate-pulse flex space-x-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="rounded-full bg-slate-200 h-16 w-16"></div>
        <div className="flex-1 space-y-4 py-1">
          <div className="h-4 bg-slate-200 rounded w-3/4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-slate-200 rounded"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-6 p-6 bg-gradient-to-br from-white to-blue-50/30 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-all hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)]">
      <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full shadow-md border-4 border-white" />
      <div>
        <h3 className="text-2xl font-bold text-slate-800">{user.name}</h3>
        <p className="text-blue-600 font-medium">{user.role}</p>
        <p className="text-slate-500 text-sm mt-1">{user.email}</p>
      </div>
    </div>
  );
}
