// Comprehensive Certification Database
const certifications = [
    // IT & Technology
    { name: "CompTIA A+", provider: "CompTIA", category: "IT & Technology", description: "Entry-level IT certification covering PC hardware and software" },
    { name: "CompTIA Network+", provider: "CompTIA", category: "IT & Technology", description: "Networking fundamentals certification" },
    { name: "CompTIA Security+", provider: "CompTIA", category: "IT & Technology", description: "Cybersecurity fundamentals certification" },
    { name: "CISSP", provider: "ISC2", category: "IT & Technology", description: "Certified Information Systems Security Professional" },
    { name: "CEH", provider: "EC-Council", category: "IT & Technology", description: "Certified Ethical Hacker" },
    { name: "CISM", provider: "ISACA", category: "IT & Technology", description: "Certified Information Security Manager" },
    { name: "CISA", provider: "ISACA", category: "IT & Technology", description: "Certified Information Systems Auditor" },
    { name: "AWS Certified Solutions Architect", provider: "Amazon", category: "IT & Technology", description: "Amazon Web Services architecture certification" },
    { name: "AWS Certified Developer", provider: "Amazon", category: "IT & Technology", description: "AWS development certification" },
    { name: "AWS Certified SysOps Administrator", provider: "Amazon", category: "IT & Technology", description: "AWS systems operations certification" },
    { name: "Microsoft Azure Administrator", provider: "Microsoft", category: "IT & Technology", description: "Azure cloud administration certification" },
    { name: "Microsoft Azure Solutions Architect", provider: "Microsoft", category: "IT & Technology", description: "Azure architecture certification" },
    { name: "Google Cloud Professional Cloud Architect", provider: "Google", category: "IT & Technology", description: "Google Cloud architecture certification" },
    { name: "CCNA", provider: "Cisco", category: "IT & Technology", description: "Cisco Certified Network Associate" },
    { name: "CCNP", provider: "Cisco", category: "IT & Technology", description: "Cisco Certified Network Professional" },
    { name: "CCIE", provider: "Cisco", category: "IT & Technology", description: "Cisco Certified Internetwork Expert" },
    { name: "RHCSA", provider: "Red Hat", category: "IT & Technology", description: "Red Hat Certified System Administrator" },
    { name: "RHCE", provider: "Red Hat", category: "IT & Technology", description: "Red Hat Certified Engineer" },
    { name: "CKA", provider: "CNCF", category: "IT & Technology", description: "Certified Kubernetes Administrator" },
    { name: "CKAD", provider: "CNCF", category: "IT & Technology", description: "Certified Kubernetes Application Developer" },
    { name: "OSCP", provider: "Offensive Security", category: "IT & Technology", description: "Offensive Security Certified Professional" },
    { name: "PMP", provider: "PMI", category: "IT & Technology", description: "Project Management Professional" },
    { name: "ITIL Foundation", provider: "Axelos", category: "IT & Technology", description: "IT Infrastructure Library Foundation" },
    { name: "Scrum Master (CSM)", provider: "Scrum Alliance", category: "IT & Technology", description: "Certified Scrum Master" },
    { name: "Oracle Database Administrator", provider: "Oracle", category: "IT & Technology", description: "Oracle DBA certification" },

    // Healthcare
    { name: "RN", provider: "State Boards of Nursing", category: "Healthcare", description: "Registered Nurse" },
    { name: "LPN/LVN", provider: "State Boards of Nursing", category: "Healthcare", description: "Licensed Practical/Vocational Nurse" },
    { name: "CNA", provider: "State Health Departments", category: "Healthcare", description: "Certified Nursing Assistant" },
    { name: "NP", provider: "AANP/ANCC", category: "Healthcare", description: "Nurse Practitioner" },
    { name: "CRNA", provider: "NBCRNA", category: "Healthcare", description: "Certified Registered Nurse Anesthetist" },
    { name: "CNM", provider: "AMCB", category: "Healthcare", description: "Certified Nurse Midwife" },
    { name: "Medical Doctor (MD)", provider: "Medical Boards", category: "Healthcare", description: "Doctor of Medicine" },
    { name: "DO", provider: "Osteopathic Medical Boards", category: "Healthcare", description: "Doctor of Osteopathic Medicine" },
    { name: "PA-C", provider: "NCCPA", category: "Healthcare", description: "Physician Assistant-Certified" },
    { name: "PharmD", provider: "NABP", category: "Healthcare", description: "Doctor of Pharmacy" },
    { name: "RPh", provider: "NABP", category: "Healthcare", description: "Registered Pharmacist" },
    { name: "DDS", provider: "Dental Boards", category: "Healthcare", description: "Doctor of Dental Surgery" },
    { name: "DMD", provider: "Dental Boards", category: "Healthcare", description: "Doctor of Dental Medicine" },
    { name: "RDH", provider: "State Dental Boards", category: "Healthcare", description: "Registered Dental Hygienist" },
    { name: "PT", provider: "FSBPT", category: "Healthcare", description: "Physical Therapist" },
    { name: "OT", provider: "NBCOT", category: "Healthcare", description: "Occupational Therapist" },
    { name: "SLP", provider: "ASHA", category: "Healthcare", description: "Speech-Language Pathologist" },
    { name: "RD", provider: "CDR", category: "Healthcare", description: "Registered Dietitian" },
    { name: "RT", provider: "ARRT", category: "Healthcare", description: "Radiologic Technologist" },
    { name: "EMT", provider: "NREMT", category: "Healthcare", description: "Emergency Medical Technician" },
    { name: "Paramedic", provider: "NREMT", category: "Healthcare", description: "National Registry Paramedic" },
    { name: "CMA", provider: "AAMA", category: "Healthcare", description: "Certified Medical Assistant" },
    { name: "RHIA", provider: "AHIMA", category: "Healthcare", description: "Registered Health Information Administrator" },
    { name: "CPT", provider: "ACE", category: "Healthcare", description: "Certified Personal Trainer" },

    // Finance & Accounting
    { name: "CPA", provider: "AICPA", category: "Finance & Accounting", description: "Certified Public Accountant" },
    { name: "CFA", provider: "CFA Institute", category: "Finance & Accounting", description: "Chartered Financial Analyst" },
    { name: "CFP", provider: "CFP Board", category: "Finance & Accounting", description: "Certified Financial Planner" },
    { name: "CMA", provider: "IMA", category: "Finance & Accounting", description: "Certified Management Accountant" },
    { name: "CIA", provider: "IIA", category: "Finance & Accounting", description: "Certified Internal Auditor" },
    { name: "FRM", provider: "GARP", category: "Finance & Accounting", description: "Financial Risk Manager" },
    { name: "Series 7", provider: "FINRA", category: "Finance & Accounting", description: "General Securities Representative" },
    { name: "Series 63", provider: "FINRA", category: "Finance & Accounting", description: "Uniform Securities Agent State Law" },
    { name: "Series 65", provider: "FINRA", category: "Finance & Accounting", description: "Uniform Investment Adviser Law" },
    { name: "ChFC", provider: "The American College", category: "Finance & Accounting", description: "Chartered Financial Consultant" },
    { name: "EA", provider: "IRS", category: "Finance & Accounting", description: "Enrolled Agent" },
    { name: "CAIA", provider: "CAIA Association", category: "Finance & Accounting", description: "Chartered Alternative Investment Analyst" },

    // Legal
    { name: "Bar License", provider: "State Bar Associations", category: "Legal", description: "Attorney license to practice law" },
    { name: "Paralegal Certificate", provider: "NALA/NFPA", category: "Legal", description: "Certified Paralegal" },
    { name: "Notary Public", provider: "State Governments", category: "Legal", description: "Notary Public Commission" },
    { name: "Patent Attorney", provider: "USPTO", category: "Legal", description: "Patent Bar Registration" },
    { name: "Legal Nurse Consultant", provider: "AALNC", category: "Legal", description: "Legal Nurse Consultant Certified" },

    // Education
    { name: "Teaching License", provider: "State Education Departments", category: "Education", description: "State Teaching Certification" },
    { name: "National Board Certification", provider: "NBPTS", category: "Education", description: "National Board Certified Teacher" },
    { name: "ESL Certification", provider: "TESOL", category: "Education", description: "English as a Second Language Teaching" },
    { name: "TEFL", provider: "Various", category: "Education", description: "Teaching English as a Foreign Language" },
    { name: "Special Education Certification", provider: "State Education Departments", category: "Education", description: "Special Education Teaching License" },
    { name: "School Principal License", provider: "State Education Departments", category: "Education", description: "Educational Leadership Certification" },
    { name: "School Counselor License", provider: "State Education Departments", category: "Education", description: "Professional School Counseling Certification" },

    // Construction & Trade
    { name: "Licensed General Contractor", provider: "State Contractor Boards", category: "Construction & Trade", description: "General Contractor License" },
    { name: "Electrician License", provider: "State Licensing Boards", category: "Construction & Trade", description: "Licensed Electrician" },
    { name: "Master Electrician", provider: "State Licensing Boards", category: "Construction & Trade", description: "Master Electrician License" },
    { name: "Plumber License", provider: "State Licensing Boards", category: "Construction & Trade", description: "Licensed Plumber" },
    { name: "Master Plumber", provider: "State Licensing Boards", category: "Construction & Trade", description: "Master Plumber License" },
    { name: "HVAC Technician", provider: "EPA/State Boards", category: "Construction & Trade", description: "HVAC Certification" },
    { name: "Welder Certification", provider: "AWS", category: "Construction & Trade", description: "Certified Welder" },
    { name: "Carpenter Certification", provider: "NCCER", category: "Construction & Trade", description: "Certified Carpenter" },
    { name: "Architect License", provider: "NCARB", category: "Construction & Trade", description: "Licensed Architect" },
    { name: "Professional Engineer (PE)", provider: "State Boards", category: "Construction & Trade", description: "Professional Engineering License" },
    { name: "Land Surveyor", provider: "State Boards", category: "Construction & Trade", description: "Professional Land Surveyor" },
    { name: "LEED AP", provider: "USGBC", category: "Construction & Trade", description: "Leadership in Energy and Environmental Design" },
    { name: "CDL Class A", provider: "State DMV", category: "Construction & Trade", description: "Commercial Driver License Class A" },

    // Real Estate
    { name: "Real Estate Agent License", provider: "State Real Estate Boards", category: "Real Estate", description: "Licensed Real Estate Salesperson" },
    { name: "Real Estate Broker", provider: "State Real Estate Boards", category: "Real Estate", description: "Licensed Real Estate Broker" },
    { name: "Real Estate Appraiser", provider: "State Appraiser Boards", category: "Real Estate", description: "Certified Real Estate Appraiser" },
    { name: "Property Manager", provider: "IREM", category: "Real Estate", description: "Certified Property Manager" },

    // Human Resources
    { name: "PHR", provider: "HRCI", category: "Human Resources", description: "Professional in Human Resources" },
    { name: "SPHR", provider: "HRCI", category: "Human Resources", description: "Senior Professional in Human Resources" },
    { name: "SHRM-CP", provider: "SHRM", category: "Human Resources", description: "SHRM Certified Professional" },
    { name: "SHRM-SCP", provider: "SHRM", category: "Human Resources", description: "SHRM Senior Certified Professional" },

    // Marketing & Sales
    { name: "Google Ads Certification", provider: "Google", category: "Marketing & Sales", description: "Google Advertising Certification" },
    { name: "Google Analytics Certification", provider: "Google", category: "Marketing & Sales", description: "Google Analytics Individual Qualification" },
    { name: "HubSpot Inbound Certification", provider: "HubSpot", category: "Marketing & Sales", description: "Inbound Marketing Certification" },
    { name: "Facebook Blueprint Certification", provider: "Meta", category: "Marketing & Sales", description: "Facebook Marketing Certification" },
    { name: "Hootsuite Social Marketing Certification", provider: "Hootsuite", category: "Marketing & Sales", description: "Social Media Marketing Certification" },
    { name: "AMA PCM", provider: "AMA", category: "Marketing & Sales", description: "Professional Certified Marketer" },

    // Quality & Manufacturing
    { name: "Six Sigma Green Belt", provider: "ASQ/IASSC", category: "Quality & Manufacturing", description: "Lean Six Sigma Green Belt" },
    { name: "Six Sigma Black Belt", provider: "ASQ/IASSC", category: "Quality & Manufacturing", description: "Lean Six Sigma Black Belt" },
    { name: "CQE", provider: "ASQ", category: "Quality & Manufacturing", description: "Certified Quality Engineer" },
    { name: "CQA", provider: "ASQ", category: "Quality & Manufacturing", description: "Certified Quality Auditor" },
    { name: "ASQ CMQOE", provider: "ASQ", category: "Quality & Manufacturing", description: "Certified Manager of Quality/Organizational Excellence" },

    // Safety & Environmental
    { name: "OSHA 10-Hour", provider: "OSHA", category: "Safety & Environmental", description: "OSHA 10-Hour Safety Training" },
    { name: "OSHA 30-Hour", provider: "OSHA", category: "Safety & Environmental", description: "OSHA 30-Hour Safety Training" },
    { name: "CSP", provider: "BCSP", category: "Safety & Environmental", description: "Certified Safety Professional" },
    { name: "CHST", provider: "BCSP", category: "Safety & Environmental", description: "Construction Health and Safety Technician" },
    { name: "CHMM", provider: "IHMM", category: "Safety & Environmental", description: "Certified Hazardous Materials Manager" },
    { name: "First Aid/CPR/AED", provider: "Red Cross/AHA", category: "Safety & Environmental", description: "First Aid and CPR Certification" },

    // Aviation
    { name: "Private Pilot License", provider: "FAA", category: "Aviation", description: "Private Pilot Certificate" },
    { name: "Commercial Pilot License", provider: "FAA", category: "Aviation", description: "Commercial Pilot Certificate" },
    { name: "ATP", provider: "FAA", category: "Aviation", description: "Airline Transport Pilot" },
    { name: "A&P Mechanic", provider: "FAA", category: "Aviation", description: "Aircraft Mechanic Certification" },
    { name: "Drone Pilot (Part 107)", provider: "FAA", category: "Aviation", description: "Remote Pilot Certificate" },

    // Automotive
    { name: "ASE Certification", provider: "ASE", category: "Automotive", description: "Automotive Service Excellence" },
    { name: "ASE Master Technician", provider: "ASE", category: "Automotive", description: "ASE Master Automobile Technician" },

    // Cosmetology & Beauty
    { name: "Cosmetology License", provider: "State Boards", category: "Cosmetology & Beauty", description: "Licensed Cosmetologist" },
    { name: "Esthetician License", provider: "State Boards", category: "Cosmetology & Beauty", description: "Licensed Esthetician" },
    { name: "Nail Technician License", provider: "State Boards", category: "Cosmetology & Beauty", description: "Licensed Nail Technician" },
    { name: "Barber License", provider: "State Boards", category: "Cosmetology & Beauty", description: "Licensed Barber" },
    { name: "Massage Therapist License", provider: "State Boards", category: "Cosmetology & Beauty", description: "Licensed Massage Therapist" },

    // Food & Beverage
    { name: "ServSafe Food Handler", provider: "ServSafe", category: "Food & Beverage", description: "Food Handler Certification" },
    { name: "ServSafe Manager", provider: "ServSafe", category: "Food & Beverage", description: "Food Safety Manager Certification" },
    { name: "Sommelier Certification", provider: "Court of Master Sommeliers", category: "Food & Beverage", description: "Certified Sommelier" },
    { name: "Certified Executive Chef", provider: "ACF", category: "Food & Beverage", description: "American Culinary Federation Chef Certification" },
    { name: "TIPS Certification", provider: "TIPS", category: "Food & Beverage", description: "Training for Intervention Procedures" },

    // Fitness & Wellness
    { name: "NASM-CPT", provider: "NASM", category: "Fitness & Wellness", description: "National Academy of Sports Medicine Certified Personal Trainer" },
    { name: "ACE Personal Trainer", provider: "ACE", category: "Fitness & Wellness", description: "American Council on Exercise Personal Trainer" },
    { name: "ISSA Certified Trainer", provider: "ISSA", category: "Fitness & Wellness", description: "International Sports Sciences Association" },
    { name: "Yoga Teacher Certification (RYT-200)", provider: "Yoga Alliance", category: "Fitness & Wellness", description: "Registered Yoga Teacher 200-hour" },
    { name: "Yoga Teacher Certification (RYT-500)", provider: "Yoga Alliance", category: "Fitness & Wellness", description: "Registered Yoga Teacher 500-hour" },

    // Data Science & Analytics
    { name: "Certified Analytics Professional", provider: "INFORMS", category: "Data Science & Analytics", description: "CAP Certification" },
    { name: "Microsoft Certified: Data Analyst Associate", provider: "Microsoft", category: "Data Science & Analytics", description: "Power BI Data Analyst" },
    { name: "Google Data Analytics Certificate", provider: "Google", category: "Data Science & Analytics", description: "Google Data Analytics Professional Certificate" },
    { name: "Tableau Desktop Specialist", provider: "Tableau", category: "Data Science & Analytics", description: "Tableau Certification" },
    { name: "SAS Certified Specialist", provider: "SAS", category: "Data Science & Analytics", description: "SAS Programming Certification" },

    // Design & Creative
    { name: "Adobe Certified Professional", provider: "Adobe", category: "Design & Creative", description: "Adobe Creative Suite Certification" },
    { name: "Autodesk Certified Professional", provider: "Autodesk", category: "Design & Creative", description: "AutoCAD Certification" },
    { name: "UX Design Certificate", provider: "Nielsen Norman Group", category: "Design & Creative", description: "UX Certification" },

    // Insurance
    { name: "Life & Health Insurance License", provider: "State Insurance Departments", category: "Insurance", description: "Life and Health Insurance Agent" },
    { name: "Property & Casualty License", provider: "State Insurance Departments", category: "Insurance", description: "Property and Casualty Insurance Agent" },
    { name: "CPCU", provider: "The Institutes", category: "Insurance", description: "Chartered Property Casualty Underwriter" },
    { name: "CLU", provider: "The American College", category: "Insurance", description: "Chartered Life Underwriter" },

    // Supply Chain & Logistics
    { name: "CPIM", provider: "APICS", category: "Supply Chain & Logistics", description: "Certified in Production and Inventory Management" },
    { name: "CSCP", provider: "APICS", category: "Supply Chain & Logistics", description: "Certified Supply Chain Professional" },
    { name: "CLTD", provider: "APICS", category: "Supply Chain & Logistics", description: "Certified in Logistics, Transportation and Distribution" },

    // Language
    { name: "DELE", provider: "Instituto Cervantes", category: "Language", description: "Spanish Language Diploma" },
    { name: "DELF/DALF", provider: "French Ministry of Education", category: "Language", description: "French Language Diploma" },
    { name: "JLPT", provider: "Japan Foundation", category: "Language", description: "Japanese Language Proficiency Test" },
    { name: "HSK", provider: "Hanban", category: "Language", description: "Chinese Proficiency Test" },
    { name: "TOEFL", provider: "ETS", category: "Language", description: "Test of English as a Foreign Language" },
    { name: "IELTS", provider: "British Council", category: "Language", description: "International English Language Testing System" },

    // Emergency Services
    { name: "Firefighter I", provider: "State Fire Marshal", category: "Emergency Services", description: "Firefighter Level I Certification" },
    { name: "Firefighter II", provider: "State Fire Marshal", category: "Emergency Services", description: "Firefighter Level II Certification" },
    { name: "Fire Officer", provider: "State Fire Marshal", category: "Emergency Services", description: "Fire Officer Certification" },
    { name: "Police Officer Certification", provider: "State POST", category: "Emergency Services", description: "Peace Officer Standards and Training" },

    // Agriculture
    { name: "Certified Crop Advisor", provider: "American Society of Agronomy", category: "Agriculture", description: "CCA Certification" },
    { name: "Pesticide Applicator License", provider: "State Agriculture Departments", category: "Agriculture", description: "Commercial Pesticide Applicator" },

    // Environmental
    { name: "LEED Green Associate", provider: "USGBC", category: "Environmental", description: "Green Building Certification" },
    { name: "Certified Environmental Professional", provider: "NAEP", category: "Environmental", description: "CEP Certification" },

    // Music
    { name: "Certified Music Therapist", provider: "CBMT", category: "Music", description: "Board Certified Music Therapist" },
    { name: "Suzuki Method Teacher", provider: "SAA", category: "Music", description: "Suzuki Teacher Certification" },

    // Mental Health
    { name: "Licensed Clinical Social Worker (LCSW)", provider: "State Boards", category: "Mental Health", description: "Clinical Social Work License" },
    { name: "Licensed Professional Counselor (LPC)", provider: "State Boards", category: "Mental Health", description: "Professional Counseling License" },
    { name: "Licensed Marriage and Family Therapist (LMFT)", provider: "State Boards", category: "Mental Health", description: "Marriage and Family Therapy License" },
    { name: "Board Certified Behavior Analyst (BCBA)", provider: "BACB", category: "Mental Health", description: "Behavior Analyst Certification" },
    { name: "Certified Addiction Counselor (CAC)", provider: "NAADAC", category: "Mental Health", description: "Addiction Counseling Certification" }
];

// State management
let filteredCertifications = [...certifications];
let currentCategory = 'all';
let currentProvider = 'all';
let searchTerm = '';

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilter = document.getElementById('categoryFilter');
const providerFilter = document.getElementById('providerFilter');
const resetBtn = document.getElementById('resetBtn');
const certificationsList = document.getElementById('certificationsList');
const certCount = document.getElementById('certCount');
const categoryButtons = document.getElementById('categoryButtons');

// Initialize app
function init() {
    populateFilters();
    createCategoryButtons();
    displayCertifications(certifications);
    attachEventListeners();
}

// Get unique categories
function getCategories() {
    return [...new Set(certifications.map(cert => cert.category))].sort();
}

// Get unique providers
function getProviders() {
    return [...new Set(certifications.map(cert => cert.provider))].sort();
}

// Populate filter dropdowns
function populateFilters() {
    const categories = getCategories();
    const providers = getProviders();

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });

    providers.forEach(provider => {
        const option = document.createElement('option');
        option.value = provider;
        option.textContent = provider;
        providerFilter.appendChild(option);
    });
}

// Create category buttons
function createCategoryButtons() {
    const categories = getCategories();

    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.textContent = category;
        button.onclick = () => filterByCategory(category);
        categoryButtons.appendChild(button);
    });
}

// Display certifications
function displayCertifications(certs) {
    certificationsList.innerHTML = '';
    certCount.textContent = certs.length;

    if (certs.length === 0) {
        certificationsList.innerHTML = '<p class="no-results">No certifications found matching your criteria.</p>';
        return;
    }

    certs.forEach(cert => {
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.innerHTML = `
            <h3>${cert.name}</h3>
            <p class="provider"><strong>Provider:</strong> ${cert.provider}</p>
            <p class="category"><strong>Category:</strong> ${cert.category}</p>
            <p class="description">${cert.description}</p>
        `;
        certificationsList.appendChild(card);
    });
}

// Filter certifications
function filterCertifications() {
    filteredCertifications = certifications.filter(cert => {
        const matchesSearch = searchTerm === '' ||
            cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cert.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cert.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cert.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory = currentCategory === 'all' || cert.category === currentCategory;
        const matchesProvider = currentProvider === 'all' || cert.provider === currentProvider;

        return matchesSearch && matchesCategory && matchesProvider;
    });

    displayCertifications(filteredCertifications);
}

// Filter by category button
function filterByCategory(category) {
    currentCategory = category;
    categoryFilter.value = category;
    filterCertifications();

    // Scroll to results
    certificationsList.scrollIntoView({ behavior: 'smooth' });
}

// Reset all filters
function resetFilters() {
    searchInput.value = '';
    categoryFilter.value = 'all';
    providerFilter.value = 'all';
    searchTerm = '';
    currentCategory = 'all';
    currentProvider = 'all';
    filterCertifications();
}

// Event listeners
function attachEventListeners() {
    searchBtn.addEventListener('click', () => {
        searchTerm = searchInput.value;
        filterCertifications();
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchTerm = searchInput.value;
            filterCertifications();
        }
    });

    categoryFilter.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        filterCertifications();
    });

    providerFilter.addEventListener('change', (e) => {
        currentProvider = e.target.value;
        filterCertifications();
    });

    resetBtn.addEventListener('click', resetFilters);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
