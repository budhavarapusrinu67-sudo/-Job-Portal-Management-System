import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);

  const login = (email, password) => {
    // mock login
    setUser({ email, name: email.split('@')[0] });
  };

  const signup = (name, email, password) => {
    // mock signup
    setUser({ name, email });
  };

  const logout = () => {
    setUser(null);
  };

  const applyForJob = (job) => {
    if (!appliedJobs.find(j => j.id === job.id)) {
      setAppliedJobs([...appliedJobs, job]);

      // Send confirmation email
      if (user && user.email) {
        const serviceId = 'service_09a6wr9'; // Your existing service ID
        const templateId = 'template_zhnei0i'; // Create a new template and put ID here
        const publicKey = 'ocRvdvMhhGoH2bVaX'; // Your existing public key

        const templateParams = {
          to_email: user.email,
          job_title: job.title,
          company_name: job.company,
          user_name: user.name || 'Candidate'
        };

        // We only send if template ID is updated to avoid using the OTP template
        if (templateId !== 'YOUR_APPLICATION_TEMPLATE_ID') {
          import('@emailjs/browser').then((emailjs) => {
            emailjs.default.send(serviceId, templateId, templateParams, publicKey)
              .then(() => console.log('Application email sent successfully'))
              .catch(err => console.error('Failed to send application email:', err));
          });
        }
      }
    }
  };

  const saveJob = (job) => {
    if (!savedJobs.find(j => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const updateUser = (updatedFields) => {
    setUser({ ...user, ...updatedFields });
  };

  return (
    <AppContext.Provider value={{ user, login, signup, logout, appliedJobs, applyForJob, savedJobs, saveJob, updateUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
