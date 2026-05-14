import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);

  const login = (email, password) => {
    // Check if user exists in localStorage
    const storedUsers = JSON.parse(localStorage.getItem('jobPortalUsers')) || {};
    const storedUser = storedUsers[email];
    
    if (storedUser) {
      setUser(storedUser);
    } else {
      // Fallback for mock login without prior signup
      let defaultName = email.split('@')[0];
      if (defaultName.toLowerCase() === 'vtu25093') {
        defaultName = 'Budhavarapu Srinu';
      }
      setUser({ email, name: defaultName });
    }
  };

  const signup = (name, email, password) => {
    const newUser = { name, email };
    setUser(newUser);
    
    // Store user in localStorage
    const storedUsers = JSON.parse(localStorage.getItem('jobPortalUsers')) || {};
    storedUsers[email] = newUser;
    localStorage.setItem('jobPortalUsers', JSON.stringify(storedUsers));

    // Send welcome email
    if (email) {
      const serviceId = 'service_09a6wr9'; 
      const templateId = 'template_m7h4cbp'; 
      const publicKey = 'ocRvdvMhhGoH2bVaX';

      const templateParams = {
        to_email: email,
        passcode: `Welcome ${name}! Your account has been successfully created.`,
        time: new Date().toLocaleTimeString()
      };

      import('@emailjs/browser').then((emailjs) => {
        emailjs.default.send(serviceId, templateId, templateParams, publicKey)
          .then((response) => {
            console.log('Welcome email sent successfully', response);
          })
          .catch(err => {
            console.error('Failed to send welcome email:', err);
          });
      });
    }
  };

  const logout = () => {
    setUser(null);
  };

  const applyForJob = (job, formData) => {
    if (!appliedJobs.find(j => j.id === job.id)) {
      const jobWithApplicationData = { ...job, applicationData: formData };
      setAppliedJobs([...appliedJobs, jobWithApplicationData]);

      // Send confirmation email
      const candidateEmail = formData?.gmail || (user && user.email);
      const candidateName = formData?.name || (user && user.name) || 'Candidate';

      if (candidateEmail) {
        const serviceId = 'service_09a6wr9'; 
        const templateId = 'template_m7h4cbp'; // Using your existing working template
        const publicKey = 'ocRvdvMhhGoH2bVaX';

        const templateParams = {
          to_email: candidateEmail,
          passcode: `SUCCESS! You have applied for the ${job.title} role at ${job.company}.`,
          time: new Date().toLocaleTimeString()
        };

        import('@emailjs/browser').then((emailjs) => {
          emailjs.default.send(serviceId, templateId, templateParams, publicKey)
            .then((response) => {
              console.log('Application email sent successfully', response);
            })
            .catch(err => {
              console.error('Failed to send application email:', err);
              alert('Failed to send confirmation email. Check console for details or verify your EmailJS Template ID.');
            });
        });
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
