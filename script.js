// script.js

// --- DYNAMIC DATABASES ---
const jobDatabase = [
  { title: "Python Developer Intern", reqSkills: ["Python", "SQL", "API", "Backend"], salary: "₹4.5L – ₹7L per year", experienceLevel: "Intern" },
  { title: "Data Analyst Intern", reqSkills: ["Python", "SQL", "Data Analysis", "Excel", "Tableau"], salary: "₹5L – ₹8L per year", experienceLevel: "Intern" },
  { title: "AI/ML Intern", reqSkills: ["Python", "Machine Learning", "TensorFlow", "Math", "Data Science"], salary: "₹6L – ₹10L per year", experienceLevel: "Intern" },
  { title: "Frontend Developer", reqSkills: ["HTML", "CSS", "JavaScript", "React"], salary: "₹5L – ₹9L per year", experienceLevel: "Fresher" },
  { title: "Software Engineering Intern", reqSkills: ["Python", "Java", "Data Structures", "Problem Solving"], salary: "₹5L – ₹8.5L per year", experienceLevel: "Intern" },
  { title: "Cloud Ops Intern", reqSkills: ["AWS", "Docker", "CI/CD", "Linux"], salary: "₹4.5L – ₹7.5L per year", experienceLevel: "Intern" },
  { title: "Senior Data Scientist", reqSkills: ["Python", "Machine Learning", "Deep Learning", "AWS", "Leadership"], salary: "₹18L – ₹28L per year", experienceLevel: "Senior (3+ years)" },
  { title: "Backend Engineer", reqSkills: ["Node.js", "Express", "MongoDB", "API", "JavaScript"], salary: "₹6L – ₹10L per year", experienceLevel: "Fresher" }
];

const possibleSkillsPool = [
  "Python", "JavaScript", "React", "SQL", "Power BI", "AWS", "Docker", "Machine Learning",
  "HTML", "CSS", "Node.js", "Java", "Data Analysis", "Communication", "Leadership",
  "API", "Backend", "Excel", "Tableau", "TensorFlow", "Math", "Data Science", 
  "Data Structures", "Problem Solving", "CI/CD", "Linux", "Deep Learning",
  "Express", "MongoDB", "Angular", "Vue", "Kubernetes", "Azure", "Git", "Agile"
];

const marketDemand = {
  "Python": "Very High", "SQL": "Very High", "React": "High", "AWS": "Very High",
  "Docker": "Growing Fast", "Machine Learning": "High", "Data Analysis": "High", "JavaScript": "High",
  "Node.js": "High", "Java": "Medium"
};

const certificationsDatabase = {
  "AWS": { name: "AWS Cloud Practitioner", impact: "Improves cloud-role eligibility by 22%" },
  "Docker": { name: "Docker Certified Associate", impact: "Increases Devops shortlist rate by 15%" },
  "Data Analysis": { name: "Google Data Analytics", impact: "Boosts analytics credibility by 28%" },
  "Tableau": { name: "Tableau Desktop Specialist", impact: "Increases interview chances by 20%" },
  "Machine Learning": { name: "IBM Data Science Professional", impact: "Increases ML shortlist rate by 18%" },
  "SQL": { name: "DataCamp SQL Fundamentals", impact: "Validates core database skills" },
  "Python": { name: "PCAP Certified Associate", impact: "Proves syntax & logic foundations" },
  "React": { name: "Meta Front-End Developer", impact: "Improves React role eligibility by 25%" },
  "Node.js": { name: "OpenJS Node.js Application Developer", impact: "Validates backend proficiency" },
  "Java": { name: "Oracle Certified Professional", impact: "Proves enterprise Java readiness" }
};

const projectsDatabase = {
  "SQL": { name: "SQL Customer Churn Analysis", desc: "Analyze customer data to predict churn using SQL queries." },
  "Tableau": { name: "Sales Dashboard", desc: "Interactive Tableau dashboard for regional sales tracking." },
  "Python": { name: "AI Resume Screening System", desc: "NLP-based script to parse and rank resumes." },
  "Machine Learning": { name: "Student Performance Predictor", desc: "Regression model predicting grades based on study habits." },
  "React": { name: "Real-time Chat App", desc: "Frontend React app using WebSockets for messaging." },
  "AWS": { name: "Serverless Image Uploader", desc: "AWS Lambda + S3 app for processing user images." },
  "Docker": { name: "Containerized Microservices", desc: "Deploying a simple node app using Docker compose." },
  "Node.js": { name: "RESTful E-commerce API", desc: "Build a backend API handling authentication and payments." },
  "Java": { name: "Inventory Management System", desc: "Enterprise-level CRUD application using Spring Boot." },
  "HTML": { name: "Responsive Portfolio Website", desc: "Showcase your work with a purely semantic HTML/CSS design." }
};

const interviewDatabase = {
  "Python": { q: "Explain Python OOP concepts.", hint: "Focus on Encapsulation, Inheritance, and Polymorphism." },
  "SQL": { q: "Difference between INNER JOIN and LEFT JOIN?", hint: "INNER returns matches in both, LEFT returns all from left." },
  "React": { q: "How does the Virtual DOM work?", hint: "It minimizes direct DOM manipulation for performance." },
  "Machine Learning": { q: "Explain Overfitting vs Underfitting.", hint: "Overfitting means memorizing training data; Underfitting means failing to learn the pattern." },
  "AWS": { q: "Explain the difference between S3 and EC2.", hint: "S3 is object storage, EC2 provides virtual servers." },
  "Node.js": { q: "What is the Event Loop?", hint: "Explain how Node handles asynchronous operations." },
  "Java": { q: "What is the difference between an Interface and an Abstract Class?", hint: "Focus on multiple inheritance and method implementations." },
  "Data Analysis": { q: "How do you handle missing values in a dataset?", hint: "Discuss imputation techniques and dropping rows." },
  "HR": { q: "Tell me about yourself.", hint: "Use Present-Past-Future structure." },
  "Behavioral": { q: "Tell me about a time you had to learn a new technology quickly.", hint: "Use the STAR method." }
};

// --- DOM ELEMENTS ---
const uploadBtn = document.getElementById('uploadBtn');
const fileUpload = document.getElementById('fileUpload');
const uploadStatus = document.getElementById('uploadStatus');
const resumeInput = document.getElementById('resumeInput');
const skillsInput = document.getElementById('skillsInput');
const deadlineInput = document.getElementById('deadlineInput');
const runAgentBtn = document.getElementById('runAgentBtn');

const inputSection = document.getElementById('inputSection');
const workflowSection = document.getElementById('workflowSection');
const terminalConsole = document.getElementById('terminalConsole');
const agentNodes = [
  document.getElementById('agent-1'), document.getElementById('agent-2'), document.getElementById('agent-3'),
  document.getElementById('agent-4'), document.getElementById('agent-5'), document.getElementById('agent-6')
];

const resultsSection = document.getElementById('resultsSection');
const topJobTitle = document.getElementById('topJobTitle');
const otherJobsList = document.getElementById('otherJobsList');
const whySelectedList = document.getElementById('whySelectedList');
const missingSkillsTags = document.getElementById('missingSkillsTags');
const roadmapGrid = document.getElementById('roadmapGrid');
const roadmapDeadline = document.getElementById('roadmapDeadline');
const coverLetterOutput = document.getElementById('coverLetterOutput');

// New DOM Elements
const readinessScoreValue = document.getElementById('readinessScoreValue');
const scoreResume = document.getElementById('scoreResume');
const scoreSkill = document.getElementById('scoreSkill');
const scoreProjects = document.getElementById('scoreProjects');
const barResume = document.getElementById('barResume');
const barSkill = document.getElementById('barSkill');
const barProjects = document.getElementById('barProjects');
const improveScoreTip = document.getElementById('improveScoreTip');
const mentorMessage = document.getElementById('mentorMessage');
const salaryInsight = document.getElementById('salaryInsight');
const strategyGrid = document.getElementById('strategyGrid');
const marketDemandList = document.getElementById('marketDemandList');
const recruiterStrengths = document.getElementById('recruiterStrengths');
const recruiterWeakness = document.getElementById('recruiterWeakness');
const certificationAdvisor = document.getElementById('certificationAdvisor');
const projectRecsList = document.getElementById('projectRecsList');
const interviewPrepGrid = document.getElementById('interviewPrepGrid');
const checklistContainer = document.getElementById('checklistContainer');
const trackerProgressValue = document.getElementById('trackerProgressValue');
const trackerBarFill = document.getElementById('trackerBarFill');

// Set default deadline
const d = new Date(); d.setDate(d.getDate() + 30); deadlineInput.valueAsDate = d;

// --- UTILS ---
const sleep = ms => new Promise(r => setTimeout(r, ms));

function showToast(msg) {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `✅ ${msg}`;
  c.appendChild(t);
  setTimeout(() => {
    t.classList.add('fade-out');
    t.addEventListener('animationend', () => t.remove());
  }, 3000);
}

// --- FILE UPLOAD ---
uploadBtn.addEventListener('click', () => fileUpload.click());
fileUpload.addEventListener('change', e => {
  const file = e.target.files[0];
  if(file) {
    uploadStatus.classList.remove('hidden');
    uploadStatus.textContent = `Reading ${file.name}...`;
    uploadStatus.style.color = "#ffbd2e"; 
    
    const reader = new FileReader();
    reader.onload = function(evt) {
      setTimeout(() => {
        uploadStatus.textContent = `Parsed successfully!`;
        uploadStatus.style.color = "#10b981"; 
        resumeInput.value = `[Parsed from ${file.name}]\n\n` + evt.target.result;
        showToast('Resume uploaded and parsed.');
      }, 800); // Small fake delay for "parsing" animation
    };
    reader.onerror = function() {
      uploadStatus.textContent = `Error parsing file.`;
      uploadStatus.style.color = "#ef4444";
    }
    // Read the file as text. Works best for .txt files.
    reader.readAsText(file);
  }
});

// --- TERMINAL LOGIC ---
async function logToTerminal(msg, type = 'normal', delay = 500) {
  await sleep(delay);
  const line = document.createElement('div');
  line.className = `log-line ${type}`;
  line.textContent = `> ${msg}`;
  terminalConsole.appendChild(line);
  terminalConsole.scrollTop = terminalConsole.scrollHeight;
}

// --- ALGORITHMS & DYNAMIC LOGIC ---
function extractSkillsFromResume(text) {
  const lowerText = text.toLowerCase();
  const extracted = new Set();
  
  possibleSkillsPool.forEach(skill => {
    // Basic substring check is sufficient for this hackathon demo
    if (lowerText.includes(skill.toLowerCase())) {
      extracted.add(skill);
    }
  });
  
  // also check explicit skills input
  const manualSkills = skillsInput.value ? skillsInput.value.split(',').map(s=>s.trim()) : [];
  manualSkills.forEach(s => {
    if(s.length > 1) extracted.add(s);
  });
  
  return Array.from(extracted);
}

function calculateMatch(userSkills, reqSkills) {
  let matchCount = 0;
  const missing = [];
  
  reqSkills.forEach(req => {
    if(userSkills.some(u => u.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(u.toLowerCase()))) {
      matchCount++;
    } else {
      missing.push(req);
    }
  });
  
  // REAL math: percentage based entirely on actual match.
  let percent = reqSkills.length > 0 ? Math.round((matchCount / reqSkills.length) * 100) : 0;
  return { percent, missing, matchCount };
}

// --- MAIN SIMULATION ---
runAgentBtn.addEventListener('click', async () => {
  const resumeText = resumeInput.value;
  const manualSkillsText = skillsInput.value;
  
  if(!resumeText && !manualSkillsText) { 
    alert("Please provide a resume or enter your core skills."); 
    return; 
  }
  
  inputSection.classList.add('hidden');
  workflowSection.classList.remove('hidden');
  terminalConsole.innerHTML = '';
  
  // 1. Resume Analyzer
  agentNodes[0].classList.add('active');
  await logToTerminal("Scanning resume intelligence...");
  await logToTerminal("Parsing unstructured text and extracting entities...", "normal", 400);
  
  const allSkills = extractSkillsFromResume(resumeText + " " + manualSkillsText);
  await logToTerminal(`Extracted Skills: [${allSkills.join(', ')}]`, "highlight", 300);
  agentNodes[0].classList.replace('active', 'completed');
  
  // 2. Job Finder
  agentNodes[1].classList.add('active');
  await logToTerminal("Running job matching engine...");
  await logToTerminal(`Querying job database (N=${jobDatabase.length} open roles)...`, "normal", 400);
  
  let scoredJobs = jobDatabase.map(job => {
    const calc = calculateMatch(allSkills, job.reqSkills);
    return { ...job, score: calc.percent, missing: calc.missing, matchCount: calc.matchCount };
  }).sort((a,b) => b.score - a.score);
  
  await logToTerminal(`Matched ${scoredJobs.length} potential roles based on actual overlap.`, "success", 400);
  agentNodes[1].classList.replace('active', 'completed');
  
  // 3. Decision Agent & Self-Correction
  agentNodes[2].classList.add('active');
  await logToTerminal("Executing explainable decision model...");
  let topJob = scoredJobs[0];
  let isCorrected = false;
  
  await logToTerminal(`Evaluating top candidate: ${topJob.title} (${topJob.score}% honest match)`, "highlight", 600);
  
  if (topJob.score < 60) {
    isCorrected = true;
    await logToTerminal("⚠️ Critical match threshold not met (<60%).", "warning", 500);
    await logToTerminal("Initiating Self-Correction Loop...", "highlight", 600);
    await logToTerminal("Detecting skill gaps & suggesting rapid learning path...", "normal", 500);
    await logToTerminal(`Simulating completion of missing requirement: ${topJob.missing[0] || 'Core Skill'}...`, "highlight", 600);
    
    // Self correction simulates adding the top missing skill
    const simulatedSkills = [...allSkills, topJob.missing[0]];
    const newCalc = calculateMatch(simulatedSkills, topJob.reqSkills);
    
    await logToTerminal("Re-evaluating profile with projected capability...", "normal", 500);
    topJob.projectedScore = newCalc.percent; 
    await logToTerminal(`Success: Projected Match score improved to ${newCalc.percent}%`, "success", 500);
  } else {
    topJob.projectedScore = topJob.score;
    await logToTerminal("Decision: Proceeding with top match based on high skill overlap.", "success", 500);
  }
  agentNodes[2].classList.replace('active', 'completed');
  
  // 4. Skill Gap
  agentNodes[3].classList.add('active');
  await logToTerminal("Detecting missing skills dynamically...");
  let gapText = topJob.missing.length > 0 ? topJob.missing.join(', ') : "None detected!";
  await logToTerminal(`Missing requirements identified: [${gapText}]`, "warning", 600);
  await logToTerminal("Recommending targeted projects & certifications...", "normal", 400);
  agentNodes[3].classList.replace('active', 'completed');
  
  // 5. Writer Agent
  agentNodes[4].classList.add('active');
  await logToTerminal("Generating role-specific interview preparation...");
  await logToTerminal("Writing personalized cover letter based on actual skills...", "highlight", 800);
  agentNodes[4].classList.replace('active', 'completed');
  
  // 6. Career Planner
  agentNodes[5].classList.add('active');
  await logToTerminal("Building project roadmap tailored to skill gaps...");
  await logToTerminal("Optimizing dynamic application strategy...", "highlight", 500);
  await logToTerminal("Success: Career Operating System Ready", "success", 400);
  agentNodes[5].classList.replace('active', 'completed');
  
  await sleep(800);
  workflowSection.classList.add('hidden');
  populateDashboard(scoredJobs, topJob, allSkills, isCorrected, resumeText);
});

// --- POPULATE DASHBOARD ---
function populateDashboard(scoredJobs, topJob, allSkills, isCorrected, resumeText) {
  // A. Top Job & Salary
  const displayScore = topJob.projectedScore || topJob.score;
  const originalScoreNote = isCorrected ? ` <span style="font-size:1rem; color:#ffbd2e;">(Projected from ${topJob.score}%)</span>` : "";
  
  topJobTitle.innerHTML = `${topJob.title} <span style="font-size:1.5rem; color:#10b981;">→ ${displayScore}% Match</span>${originalScoreNote}`;
  salaryInsight.textContent = `Expected Salary Range: ${topJob.salary}`;
  
  // 1. AI Readiness Score (Calculated honestly)
  // Base = Match %
  // +10 if resume > 200 chars
  // -5 for each missing skill
  let resumeQuality = resumeText.length > 200 ? 90 : (resumeText.length > 50 ? 60 : 30);
  let baseReadiness = topJob.score;
  let penalty = topJob.missing.length * 5;
  let rScore = Math.round((baseReadiness * 0.5) + (resumeQuality * 0.3) + (100 - penalty) * 0.2);
  
  if(rScore < 10) rScore = 10;
  if(rScore > 100) rScore = 100;

  animateValue(readinessScoreValue, 0, rScore, 1000);
  
  setTimeout(() => {
    barResume.style.width = `${resumeQuality}%`; scoreResume.textContent = `${resumeQuality}%`;
    barSkill.style.width = `${topJob.score}%`; scoreSkill.textContent = `${topJob.score}%`;
    
    let projScore = 100 - penalty;
    if(projScore < 0) projScore = 0;
    barProjects.style.width = `${projScore}%`; scoreProjects.textContent = `${projScore}%`;
  }, 200);

  if (topJob.missing.length > 0) {
    improveScoreTip.innerHTML = `Build a <span>${topJob.missing[0]} project</span> to increase match score by ~${Math.round(100/topJob.reqSkills.length)}%.`;
  } else {
    improveScoreTip.innerHTML = `You are highly matched! Prepare for <span>Behavioral Interviews</span> to secure the role.`;
  }

  // 3. Mentor Coach (Dynamic)
  mentorMessage.innerHTML = `Based on your ${allSkills.length} detected skills, your profile is strongest for <strong>${topJob.title}</strong>.<br><br>`;
  if(isCorrected) {
    mentorMessage.innerHTML += `Your initial match was low (${topJob.score}%). Improving <strong>${topJob.missing[0]}</strong> is absolutely critical to pass the ATS filter for this role.`;
  } else if(topJob.missing.length > 0) {
    mentorMessage.innerHTML += `You have a solid foundation. Improving <strong>${topJob.missing[0]}</strong> and <strong>${topJob.missing[1] || 'soft skills'}</strong> can increase your interview success rate significantly.`;
  } else {
    mentorMessage.innerHTML += `You are exceptionally well-qualified for this role (${topJob.score}% match). Focus your energy on networking and tailoring your cover letter rather than mass applying.`;
  }

  // B. Why Selected (Explainer Engine - Dynamic)
  whySelectedList.innerHTML = `
    <div class="why-selected-item"><span class="icon">🎯</span><p><strong>${topJob.score}% technical skill overlap</strong>You matched ${topJob.matchCount} out of ${topJob.reqSkills.length} core requirements for this exact role.</p></div>
    <div class="why-selected-item"><span class="icon">📈</span><p><strong>Alignment with ${topJob.experienceLevel} level</strong>Based on the profile structure, this role matches your career trajectory.</p></div>
  `;
  if (allSkills.length > 0) {
     whySelectedList.innerHTML += `<div class="why-selected-item"><span class="icon">🚀</span><p><strong>Leverages your strengths</strong>Perfectly utilizes your existing knowledge in ${allSkills.slice(0,2).join(' and ')}.</p></div>`;
  }

  // C. Skill Gaps (Honest)
  missingSkillsTags.innerHTML = '';
  if(topJob.missing.length === 0) {
    missingSkillsTags.innerHTML = '<span class="tag" style="background:rgba(16,185,129,0.1);color:#10b981;border-color:rgba(16,185,129,0.3)">Fully Qualified - No Major Gaps</span>';
  } else {
    topJob.missing.forEach(m => { missingSkillsTags.innerHTML += `<span class="tag">${m}</span>`; });
  }

  // 4. Certification Advisor (Dynamic)
  certificationAdvisor.innerHTML = '';
  let certCount = 0;
  topJob.missing.forEach(m => {
    for(const [key, cert] of Object.entries(certificationsDatabase)) {
      if(m.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(m.toLowerCase())) {
        if(certCount < 3) { // Limit to 3
          certificationAdvisor.innerHTML += `<div class="rec-item"><h4>🏅 ${cert.name}</h4><span class="rec-impact">${cert.impact}</span></div>`;
          certCount++;
        }
      }
    }
  });
  if(certCount === 0 && topJob.missing.length > 0) {
    certificationAdvisor.innerHTML = `<div class="rec-item"><h4>🏅 Advanced ${topJob.missing[0]} Course</h4><span class="rec-impact">Crucial to meet minimum role requirements.</span></div>`;
  } else if (certCount === 0) {
    certificationAdvisor.innerHTML = `<div class="rec-item"><h4>🏅 Professional Scrum Master I</h4><span class="rec-impact">Shows Agile competence to stand out.</span></div>`;
  }

  // 5. Project Recommendation Engine (Dynamic)
  projectRecsList.innerHTML = '';
  let projCount = 0;
  topJob.missing.forEach(m => {
    for(const [key, proj] of Object.entries(projectsDatabase)) {
      if(m.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(m.toLowerCase())) {
        if(projCount < 2) {
          projectRecsList.innerHTML += `<div class="rec-item" style="flex-direction:column;"><h4>💻 ${proj.name}</h4><p>${proj.desc}</p></div>`;
          projCount++;
        }
      }
    }
  });
  if(projCount === 0 && topJob.missing.length > 0) {
    projectRecsList.innerHTML = `<div class="rec-item" style="flex-direction:column;"><h4>💻 ${topJob.missing[0]} Implementation Project</h4><p>Build a real-world application showcasing your missing ${topJob.missing[0]} skill.</p></div>`;
  } else if (projCount === 0) {
    projectRecsList.innerHTML = `<div class="rec-item" style="flex-direction:column;"><h4>💻 Full-Stack Portfolio</h4><p>Combine your skills into a massive deployed application.</p></div>`;
  }

  // 6. Interview Prep Simulator (Dynamic based on matched + required)
  interviewPrepGrid.innerHTML = '';
  let intCount = 0;
  const interviewTopics = [...new Set([...topJob.reqSkills, ...allSkills])];
  
  interviewTopics.forEach(s => {
    for(const [key, prep] of Object.entries(interviewDatabase)) {
      if(s.toLowerCase().includes(key.toLowerCase()) && intCount < 3 && key !== "HR" && key !== "Behavioral") {
        interviewPrepGrid.innerHTML += `<div class="interview-card"><h4>${key} Technical</h4><div class="question">${prep.q}</div><div class="hint"><span>Hint:</span> ${prep.hint}</div></div>`;
        intCount++;
      }
    }
  });
  
  if(intCount < 2) {
     interviewPrepGrid.innerHTML += `<div class="interview-card"><h4>Role Specific Technical</h4><div class="question">How would you approach a critical problem in ${topJob.title}?</div><div class="hint"><span>Hint:</span> Discuss your thought process and tools.</div></div>`;
  }
  
  interviewPrepGrid.innerHTML += `<div class="interview-card"><h4>HR / Behavioral</h4><div class="question">${interviewDatabase["HR"].q}</div><div class="hint"><span>Hint:</span> ${interviewDatabase["HR"].hint}</div></div>`;

  // 12. Smart Application Strategy (Dynamic categorization)
  strategyGrid.innerHTML = '';
  let applyHtml = `<ul>`;
  let improveHtml = `<ul>`;
  let avoidHtml = `<ul>`;
  
  scoredJobs.forEach(job => {
    if(job.experienceLevel.includes("Senior")) {
       avoidHtml += `<li>${job.title} (${job.score}%)</li>`;
    } else if(job.score >= 70) {
       applyHtml += `<li>${job.title} (${job.score}%)</li>`;
    } else {
       improveHtml += `<li>${job.title} (${job.score}%)</li>`;
    }
  });
  
  if(applyHtml === `<ul>`) applyHtml += `<li>None yet. Focus on improving score!</li>`;
  if(improveHtml === `<ul>`) improveHtml += `<li>None.</li>`;
  
  applyHtml += `</ul>`; improveHtml += `</ul>`; avoidHtml += `</ul>`;
  
  strategyGrid.innerHTML += `<div class="strategy-card apply"><h4>✅ Apply Now (>70%)</h4>${applyHtml}</div>`;
  strategyGrid.innerHTML += `<div class="strategy-card improve"><h4>⏳ Improve First (<70%)</h4>${improveHtml}</div>`;
  strategyGrid.innerHTML += `<div class="strategy-card avoid"><h4>🛑 Avoid For Now</h4>${avoidHtml}</div>`;

  // 10. Market Demand (Dynamic matching user skills)
  marketDemandList.innerHTML = '';
  Object.entries(marketDemand).slice(0, 5).forEach(([skill, trend]) => {
    let trendClass = trend === "Very High" ? "high" : "medium";
    let hasSkill = allSkills.some(u => u.toLowerCase() === skill.toLowerCase()) ? "✓" : "❌ (Missing)";
    marketDemandList.innerHTML += `<div class="demand-item"><span>${skill} <span style="color:var(--text-secondary);font-size:0.8rem;">${hasSkill}</span></span><span class="demand-trend ${trendClass}">${trend}</span></div>`;
  });

  // 13. Recruiter View (Dynamic strengths/weaknesses)
  recruiterStrengths.innerHTML = ''; recruiterWeakness.innerHTML = '';
  
  if (allSkills.length > 0) {
    recruiterStrengths.innerHTML += `<li>Strong keyword matching for ${allSkills.slice(0,2).join(', ')}.</li>`;
  } else {
    recruiterStrengths.innerHTML += `<li>Eager to learn new technologies.</li>`;
  }
  recruiterStrengths.innerHTML += `<li>Clear alignment with ${topJob.experienceLevel} level expectations.</li>`;
  
  if(topJob.missing.length > 0) {
    recruiterWeakness.innerHTML += `<li>Explicitly missing ${topJob.missing[0]} which is required for this role.</li>`;
  }
  if(resumeText.length < 200) {
    recruiterWeakness.innerHTML += `<li>Resume lacks detail and quantifiable achievements (too short).</li>`;
  } else {
    recruiterWeakness.innerHTML += `<li>Ensure projects clearly reflect the stated skills.</li>`;
  }

  // 7. Daily Progress Tracker (Dynamic)
  checklistContainer.innerHTML = '';
  if (resumeText.length < 200) {
    checklistContainer.innerHTML += `<label class="checklist-item"><input type="checkbox"> Expand Resume bullet points with metrics</label>`;
  }
  if (topJob.missing.length > 0) {
    checklistContainer.innerHTML += `<label class="checklist-item"><input type="checkbox"> Complete crash course in ${topJob.missing[0]}</label>`;
    checklistContainer.innerHTML += `<label class="checklist-item"><input type="checkbox"> Build a mini-project utilizing ${topJob.missing[0]}</label>`;
  } else {
    checklistContainer.innerHTML += `<label class="checklist-item"><input type="checkbox"> Apply to 5 ${topJob.title} roles today</label>`;
  }
  checklistContainer.innerHTML += `<label class="checklist-item"><input type="checkbox"> Practice Behavioral STAR Method</label>`;
  checklistContainer.innerHTML += `<label class="checklist-item"><input type="checkbox"> Network with 2 recruiters on LinkedIn</label>`;
  
  // Interactive checklist logic
  const checkboxes = checklistContainer.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', (e) => {
      if(e.target.checked) e.target.parentElement.classList.add('completed');
      else e.target.parentElement.classList.remove('completed');
      
      let checked = checklistContainer.querySelectorAll('input[type="checkbox"]:checked').length;
      let pct = Math.round((checked / checkboxes.length) * 100);
      trackerProgressValue.textContent = `${pct}% completed`;
      trackerBarFill.style.width = `${pct}%`;
    });
  });

  // Roadmap Grid (Dynamic)
  roadmapGrid.innerHTML = '';
  roadmapDeadline.textContent = deadlineInput.value;
  const steps = [];
  if(topJob.missing.length > 0) {
    steps.push({ time: "Phase 1 (Days 1-10)", task: `Intensive study on missing skills: ${topJob.missing.slice(0,2).join(', ')}` });
    steps.push({ time: "Phase 2 (Days 11-20)", task: `Build recommended project utilizing ${topJob.missing[0]}` });
    steps.push({ time: "Phase 3 (Days 21-30)", task: `Update portfolio and submit application for ${topJob.title}.` });
  } else {
    steps.push({ time: "Week 1", task: `Deep dive into ${topJob.title} interview prep.` });
    steps.push({ time: "Week 2", task: `Refine portfolio projects & GitHub activity.` });
    steps.push({ time: "Week 3", task: `Submit applications and do mock interviews.` });
  }
  steps.forEach(s => { roadmapGrid.innerHTML += `<div class="roadmap-step"><h4>${s.time}</h4><p>${s.task}</p></div>`; });

  // Cover Letter (Dynamic)
  const strongSkills = allSkills.length > 0 ? allSkills.slice(0,2).join(' and ') : "my technical background";
  coverLetterOutput.value = `Dear Hiring Manager,\n\nI am thrilled to apply for the ${topJob.title} position. As a candidate with a strong foundation in ${strongSkills}, I was immediately drawn to this opportunity.\n\nMy core competencies match your technical requirements by ${topJob.score}%. While I am continuously learning and actively upskilling in areas like ${topJob.missing[0] || 'advanced system design'}, I am highly adaptable and have already structured a personal roadmap to rapidly master your specific stack before my start date.\n\nI would love to bring my problem-solving mindset and dedication to your team. Thank you for your time and consideration.\n\nSincerely,\nCandidate`;
  
  resultsSection.classList.remove('hidden');
}

function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start);
    if (progress < 1) { window.requestAnimationFrame(step); }
  };
  window.requestAnimationFrame(step);
}

// Copy logic
document.getElementById('copyClBtn').addEventListener('click', () => {
  coverLetterOutput.select(); document.execCommand('copy'); showToast('Cover letter copied!');
});

// Reset
document.getElementById('resetBtn').addEventListener('click', () => {
  resultsSection.classList.add('hidden');
  inputSection.classList.remove('hidden');
  agentNodes.forEach(n => n.className = 'agent-node');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
