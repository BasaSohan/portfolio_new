// Certifications from the LinkedIn export (Certifications.csv), 2026-12-15.
export interface Certification {
  name: string;
  authority: string;
  date?: string;
  url: string;
  post?: string; // LinkedIn post announcing this completion
}

export const certifications: Certification[] = [
  { name: "Advance SQL", authority: "Kaggle", date: "Jan 2026", url: "https://www.kaggle.com/learn/certification/basasohan/advanced-sql", post: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7419391765423706112" },
  { name: "JPMorganChase - Software Engineering Job Simulation", authority: "Forage", url: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_cCpLRTorry8sZFMfW_1769623041460_completion" },
  { name: "AWS - Solutions Architecture Job Simulation", authority: "Forage", url: "https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_cCpLRTorry8sZFMfW_1768927398773_completion_certifi" },
  { name: "Intro to SQL", authority: "Kaggle", date: "Oct 2025", url: "https://www.kaggle.com/learn/certification/basasohan/intro-to-sql" },
  { name: "Applied Data Science with Python - Level 2", authority: "IBM", date: "Jul 2025", url: "https://www.credly.com/badges/bdc1ba5f-bc39-4609-ab0e-3d0a1814b1a5/linked_in_profile", post: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7354050739188469761" },
  { name: "Machine Learning with Python - Level 1", authority: "IBM", date: "Jul 2025", url: "https://www.credly.com/badges/622675d3-9fda-4362-b0dc-332ffefc64ee/linked_in_profile" },
  { name: "Machine Learning with Python", authority: "Cognitive Class", date: "Jul 2025", url: "https://courses.cognitiveclass.ai/certificates/f3238a08c3734d8d8a49180acdaddc40" },
  { name: "SQL and Relational Databases 101", authority: "Cognitive Class", date: "Jul 2025", url: "https://courses.cognitiveclass.ai/certificates/9c4ae4e543594b84bed7266299fa1f39" },
  { name: "Data Analysis with Python", authority: "Cognitive Class", date: "Mar 2025", url: "https://courses.cognitiveclass.ai/certificates/29658c3065c74aa985c9bcf54de1446b" },
  { name: "Data Visualization with Python", authority: "Cognitive Class", date: "Mar 2025", url: "https://courses.cognitiveclass.ai/certificates/b093a7cb38ec4264af61b9aa02eb4f3b" },
  { name: "Python 101 for Data Science", authority: "Cognitive Class", date: "Feb 2025", url: "https://courses.cognitiveclass.ai/certificates/f8f4008c284647b9b0608eba4d8e15a8" },
  { name: "Python for Data Science", authority: "IBM", date: "Feb 2025", url: "https://www.credly.com/badges/f3a70882-77f7-4bf6-9078-9a1ceee4b114/linked_in_profile", post: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7326621715134902272" },
  { name: "Data Analysis Using Python", authority: "IBM", date: "Mar 2025", url: "https://www.credly.com/badges/8e1c5b6a-e5f5-40e5-ae19-370fc2633049/linked_in_profile", post: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7326621904117579778" },
  { name: "Data Visualization Using Python", authority: "IBM", date: "Mar 2025", url: "https://www.credly.com/badges/0582a9b5-3a07-426a-b9d2-f670f64f9f92/linked_in_profile", post: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7326621225638653953" },
  { name: "Data Analytics Essentials", authority: "Cisco", date: "Mar 2025", url: "https://www.credly.com/badges/32ad63a8-c816-45c4-8029-72fbb76cb7e5/linked_in_profile", post: "https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7326621516303904769" },
  { name: "Accenture - Data Analytics & Visualization Job Simulation", authority: "Forage", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/T6kdcdKSTfg2aotxT/hzmoNKtzvAzXsEqx8_T6kdcdKSTfg2aotxT_cCpLRTorry8sZFMfW_1746803191676_completion_certificate.pdf" },
  { name: "Deloitte Australia - Data Analytics Job Simulation", authority: "Forage", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_cCpLRTorry8sZFMfW_1746803190777_completion_certificate.pdf" },
  { name: "Tata - Data Visualisation Job Simulation", authority: "Forage", url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_cCpLRTor", post: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7373350426420891648" },
];
