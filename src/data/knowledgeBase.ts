export interface KnowledgeChunk {
  id: string;
  title: string;
  category: 'Overview' | 'Education' | 'Experience' | 'Projects' | 'Publications' | 'Skills' | 'Story' | 'Contact';
  content: string;
  keywords: string[];
}

/**
 * Personal RAG Knowledge Base for Karthikraja S.
 * Add, edit, or expand chunks below — the RAG service automatically embeds
 * and retrieves the most relevant chunks when visitors ask questions.
 */
export const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: 'overview',
    title: 'Profile & Bio',
    category: 'Overview',
    keywords: ['karthik', 'karthikraja', 'sivakumar', 'about', 'who', 'bio', 'developer', 'available', 'opportunities', 'hire'],
    content:
      'Karthikraja S (Karthikraja Sivakumar) is a Software Developer driven by crafting scalable, real-world solutions. He is an M.Sc. Software Systems student at KG College of Arts and Science, a published AI researcher, and an active Data Analytics mentor. He is currently open to new opportunities.',
  },
  {
    id: 'education',
    title: 'Education',
    category: 'Education',
    keywords: ['education', 'degree', 'college', 'msc', 'kg college', 'gpa', 'grades', 'hslc', 'sslc', 'school', 'study', 'studying'],
    content:
      'Karthikraja is pursuing an M.Sc. in Software Systems at KG College of Arts and Science (2022 – 2027) with a GPA of 8.5. Previously, he completed both his HSLC and SSLC with 86%.',
  },
  {
    id: 'experience-elgi',
    title: 'ELGI Equipments Internship',
    category: 'Experience',
    keywords: ['elgi', 'intern', 'internship', 'work', 'experience', 'dojo', 'ollama', 'translation', 'power bi', 'etl', 'python'],
    content:
      'From May 2025 to September 2025, Karthikraja worked as an Intern in the Digital Innovation Dojo at ELGI Equipments Ltd. His work included building automated AI translation pipelines using the Ollama LLM API, developing Power BI dashboards, and creating Python ETL pipelines.',
  },
  {
    id: 'experience-codetech',
    title: 'Data Analytics Mentor at CodeTech',
    category: 'Experience',
    keywords: ['codetech', 'mentor', 'mentoring', 'data analytics', 'teaching', 'sessions', 'experience', 'present', 'current'],
    content:
      'Since May 2026 (Present), Karthikraja has been working as a Data Analytics Mentor at CodeTech, where he mentors students in Data Analytics, facilitates live technical sessions, and guides hands-on assignments.',
  },
  {
    id: 'publication-aicte',
    title: 'AICTE-VAANI Publication',
    category: 'Publications',
    keywords: ['publication', 'paper', 'research', 'aicte', 'vaani', 'conference', 'eat-sleep-train-repeat', 'overtraining', 'published'],
    content:
      'In August 2025, Karthikraja authored and presented the research paper "Eat-Sleep-Train-Repeat" at the AICTE-VAANI Conference, proposing an AI-driven system designed to detect and prevent athletic overtraining.',
  },
  {
    id: 'project-estr',
    title: 'Eat-Sleep-Train-Repeat Project',
    category: 'Projects',
    keywords: ['project', 'projects', 'eat-sleep-train-repeat', 'eat sleep train repeat', 'ai', 'web', 'dashboard', 'heatmap', 'weekly report', 'overtraining'],
    content:
      'Eat-Sleep-Train-Repeat is Karthikraja’s featured AI / Web project. It implements an AI-driven system to prevent overtraining, complete with an interactive analytics Dashboard, Weekly Report tracking, and a training Heat Map visualization.',
  },
  {
    id: 'skills-tech',
    title: 'Tech Arsenal & Skills',
    category: 'Skills',
    keywords: ['skills', 'tech', 'stack', 'tools', 'languages', 'frameworks', 'java', 'python', 'spring boot', 'django', 'html', 'css', 'sql', 'ollama', 'langchain', 'pandas', 'power bi', 'ai', 'llm'],
    content:
      'Karthikraja’s core Tech Arsenal includes Java, Python, Spring Boot, Django, HTML/CSS, SQL, Ollama, LangChain, Pandas, and Power BI. He focuses on backend/web development, data analytics, ETL pipelines, and LLM-powered AI applications.',
  },
  {
    id: 'storytelling-erode',
    title: 'Public Speaking & Storytelling',
    category: 'Story',
    keywords: ['speaking', 'public speaking', 'storytelling', 'erode', 'texavalley', 'confidence', 'soft skills', 'communication', 'event'],
    content:
      'Stepping out of his comfort zone, Karthikraja spoke at a storytelling event at Fun City, Texavalley Mall in Erode in front of experienced professionals. Despite feeling 70% hesitant beforehand, he took the leap with the remaining 30%, delivered his speech smoothly without stammering, and earned warm appreciation from the audience.',
  },
  {
    id: 'contact-links',
    title: 'Contact & Social Links',
    category: 'Contact',
    keywords: ['contact', 'email', 'phone', 'number', 'call', 'reach', 'github', 'linkedin', 'social', 'links', 'hire', 'connect'],
    content:
      'You can reach Karthikraja S via Email at karthikraja200226@gmail.com or by Phone at +91 99449 10261. His GitHub profile is https://github.com/karthikraja100 and his LinkedIn profile is https://www.linkedin.com/in/karthikraja-sivakumar/.',
  },
];
