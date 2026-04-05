export const fetchMockApplications = async () => {
  // Seed data with semantic smart IDs: CompanyInitials-RoleInitials-SeqNum
  return [
    { id: "TCS-SE-1",  company: "Tata Consultancy Services", role: "Systems Engineer",        location: "Pune",      salary: 700000,  currency: "INR", platform: "LinkedIn",        status: "Applied",      appliedDate: "2026-03-25", interviewDate: "",           notes: "Applied through campus placement portal.",           bookmarked: false, resumeUrl: "https://drive.google.com/file/d/view?usp=sharing" },
    { id: "I-TA-2",    company: "Infosys",                  role: "Technology Analyst",       location: "Bangalore", salary: 1200000, currency: "INR", platform: "Company Website", status: "Interviewing", appliedDate: "2026-03-15", interviewDate: "2026-04-05", notes: "First round technical cleared. Preparing for HR round.", bookmarked: true  },
    { id: "W-SSE-3",   company: "Wipro",                    role: "Senior Software Engineer", location: "Hyderabad", salary: 1500000, currency: "INR", platform: "Naukri",          status: "Applied",      appliedDate: "2026-03-20", interviewDate: "",           notes: "Requires mandatory 90 days notice period.",          bookmarked: false },
    { id: "HCL-LD-4",  company: "HCLTech",                  role: "Lead Developer",           location: "Noida",     salary: 1800000, currency: "INR", platform: "LinkedIn",        status: "Offer",        appliedDate: "2026-02-10", interviewDate: "2026-03-01", notes: "Offer accepted. Joining next month.",                 bookmarked: true  },
    { id: "TM-CA-5",   company: "Tech Mahindra",             role: "Cloud Architect",          location: "Chennai",   salary: 2200000, currency: "INR", platform: "Referral",        status: "Applied",      appliedDate: "2026-03-28", interviewDate: "",           notes: "Referred by former colleague.",                       bookmarked: true  },
    { id: "G-SEL-6",   company: "Google",                    role: "Software Engineer L4",     location: "Bangalore", salary: 4500000, currency: "INR", platform: "Company Website", status: "Rejected",     appliedDate: "2026-01-15", interviewDate: "2026-02-20", notes: "Failed in system design round.",                      bookmarked: false, resumeUrl: "https://drive.google.com/file/d/view?usp=sharing" },
    { id: "M-SDEII-7", company: "Microsoft",                 role: "SDE II",                   location: "Hyderabad", salary: 4200000, currency: "INR", platform: "LinkedIn",        status: "Interviewing", appliedDate: "2026-03-10", interviewDate: "2026-04-10", notes: "Preparing Leetcode hard problems.",                   bookmarked: true  },
    { id: "A-SDEI-8",  company: "Amazon",                    role: "SDE I",                    location: "Bangalore", salary: 3500000, currency: "INR", platform: "Company Website", status: "Applied",      appliedDate: "2026-03-27", interviewDate: "",           notes: "Online assessment mail received.",                    bookmarked: false },
    { id: "A-AD-9",    company: "Accenture",                  role: "Application Developer",    location: "Mumbai",    salary: 900000,  currency: "INR", platform: "Indeed",          status: "Applied",      appliedDate: "2026-03-22", interviewDate: "",           notes: "Standard application.",                               bookmarked: false },
    { id: "C-FD-10",   company: "Cognizant",                  role: "Frontend Developer",       location: "Remote",    salary: 1100000, currency: "INR", platform: "LinkedIn",        status: "Applied",      appliedDate: "2026-03-18", interviewDate: "",           notes: "React specific role.",                                bookmarked: false }
  ];
};

export const getCompanyLogo = (companyName) => {
  if (!companyName) return '';
  const domain = companyName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  return `https://logo.clearbit.com/${domain}`;
};
