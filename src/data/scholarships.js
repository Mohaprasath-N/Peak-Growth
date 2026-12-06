(function (global) {
  const SkillPath = (global.SkillPath = global.SkillPath || {});

  SkillPath.ScholarshipsData = [
    {
      id: "sch-nsp-css",
      name: "Central Sector Scheme of Scholarship for College & University Students",
      category: "National Scholarship Portal (NSP)",
      provider: "Department of Higher Education, Govt. of India",
      benefits: "₹12,000/year (UG first 3 years) and ₹20,000/year (PG / 4th-5th year)",
      eligibilitySummary: "Top 20th percentile in Class 12 board exam; pursuing regular degree; family income criteria applies.",
      incomeLimitValue: 450000,
      minEducation: ["Undergraduate", "Postgraduate"],
      minPercentage: 75,
      documents: ["Class 12 Marksheet", "Family Income Certificate", "Aadhaar & Bank Passbook", "Bonafide College Certificate"],
      deadline: "Annual NSP Cycle (Verify live dates on scholarships.gov.in)",
      verificationStatus: "Official Portal Reference — Verify Current Cycle",
      url: "https://scholarships.gov.in/"
    },
    {
      id: "sch-nsp-postmatric",
      name: "Post-Matric Scholarship Schemes (Central & State on NSP)",
      category: "Government & State Scholarships",
      provider: "National Scholarship Portal / State Welfare Departments",
      benefits: "Tuition fee reimbursement + maintenance allowance depending on scheme & state",
      eligibilitySummary: "Students from Class 11 through PhD belonging to eligible categories and income brackets.",
      incomeLimitValue: 250000,
      minEducation: ["School", "Diploma", "Undergraduate", "Postgraduate"],
      minPercentage: 50,
      documents: ["Previous Year Marksheet", "Income Certificate", "Community/Category Certificate (where applicable)", "Institution Verification"],
      deadline: "Annual State/NSP Window (Verify on scholarships.gov.in)",
      verificationStatus: "Official Portal Reference — Verify Eligibility & Dates",
      url: "https://scholarships.gov.in/"
    },
    {
      id: "sch-aicte-pragati",
      name: "AICTE Pragati / Saksham Technical Scholarship",
      category: "College & Technical Scholarships",
      provider: "AICTE (All India Council for Technical Education)",
      benefits: "₹50,000 per annum towards tuition, books, and learning equipment",
      eligibilitySummary: "Admitted to 1st/2nd year AICTE-approved Diploma or Degree technical courses (Pragati for girl students; Saksham for specially-abled students); income ceiling applies.",
      incomeLimitValue: 800000,
      minEducation: ["Diploma", "Undergraduate"],
      minPercentage: 50,
      documents: ["Admission Letter", "Income Certificate", "10th/12th Marksheets", "Bank Details"],
      deadline: "Annual NSP Window (Verify on AICTE / NSP portal)",
      verificationStatus: "Official Portal Reference — Verify Scheme Rules",
      url: "https://www.aicte-india.org/schemes/students-development-schemes"
    },
    {
      id: "sch-skill-india",
      name: "Skill India Digital & PMKVY Free Skill Development",
      category: "Free Skill Development Programmes",
      provider: "Ministry of Skill Development & Entrepreneurship (NSDC)",
      benefits: "100% Free short-term industry training + recognized NSQF skill certification",
      eligibilitySummary: "Open to school/college youth seeking job-ready digital, electronics, retail, or technical skills. No income barrier.",
      incomeLimitValue: null,
      minEducation: ["School", "Diploma", "Undergraduate", "Postgraduate"],
      minPercentage: 0,
      documents: ["Aadhaar ID", "Basic Educational Proof"],
      deadline: "Rolling Enrollment Year-Round",
      verificationStatus: "Official Portal — Verify Course Availability Near You",
      url: "https://www.skillindiadigital.gov.in/"
    },
    {
      id: "sch-coursera-aid",
      name: "Coursera Financial Aid & Google Certificate Scholarships",
      category: "Low-Cost Certification Assistance",
      provider: "Coursera / Partner Foundations",
      benefits: "Up to 90%–100% fee waiver on paid Coursera & Google Career Certificates",
      eligibilitySummary: "Students who cannot afford course fees can submit a short financial aid application per course.",
      incomeLimitValue: null,
      minEducation: ["School", "Diploma", "Undergraduate", "Postgraduate"],
      minPercentage: 0,
      documents: ["Written Statement of Financial Need & Career Goals (online form)"],
      deadline: "Rolling (Reviewed ~15 days after application)",
      verificationStatus: "Official Program — Aid Terms Vary by Course",
      url: "https://www.coursera.support/s/article/209819033-Apply-for-Financial-Aid"
    },
    {
      id: "sch-state-firstgen",
      name: "State First-Generation Graduate & Merit-Cum-Means Tuition Aid",
      category: "State Scholarships",
      provider: "Respective State Higher Education Departments",
      benefits: "Partial or full tuition fee waiver for first-generation college entrants & meritorious low-income students",
      eligibilitySummary: "First member in family pursuing higher education (e.g. state engineering/arts/science schemes); rules vary by state.",
      incomeLimitValue: 600000,
      minEducation: ["Diploma", "Undergraduate"],
      minPercentage: 55,
      documents: ["First-Graduate Certificate (State Tahsildar)", "Income Certificate", "Counseling Allotment Order"],
      deadline: "During College Admission / Annual Renewal",
      verificationStatus: "Needs State-Specific Verification (Check Your State Portal)",
      url: "https://scholarships.gov.in/"
    }
  ];
})(window);
