/**
 * Featured projects with category support.
 * Categories: language_models | computer_vision | nlp_audio | deployment | machine_learning
 *
 * To add a new project:
 * 1. Add an object with id, title, description, tags, githubUrl, notebookUrl (or homepage)
 * 2. Set category to one of the above
 * 3. Optional: modelTech for the "Model / Tech:" line
 * 4. Set **addedAt** to the calendar day you add it (ISO `YYYY-MM-DD`). The UI sorts
 *    newest-first, so new entries automatically appear at the top—you can append anywhere in this file.
 */

export const featuredProjectCategories = [
  { id: 'language_models', label: 'Mini GPT / Language Models' },
  { id: 'computer_vision', label: 'Computer Vision' },
  { id: 'nlp_audio', label: 'NLP / Audio AI' },
  { id: 'deployment', label: 'Deployment / Full-stack AI apps' },
  { id: 'machine_learning', label: 'Machine Learning' },
]

export const featuredProjects = [
  {
    id: 'brain-tumor-detection',
    addedAt: '2024-09-01',
    category: 'computer_vision',
    title: 'Brain Tumor Detection (MRI)',
    githubUrl: 'https://github.com/Abdrakib/brain-tumor-ai-app',
    demoUrl: 'https://ai-ml-portfolio-theta.vercel.app',
    notebookUrl: 'https://github.com/Abdrakib/AI_ML-Portfolio/tree/main/03_computer_vision/Brain_Tumor_Detection',
    tags: ['Computer Vision', 'Deep Learning', 'Grad-CAM'],
    modelTech: 'TensorFlow • CNN • Grad-CAM',
    description: 'Deep learning web app for brain tumor detection from MRI scans with Grad-CAM explainability.',
  },
  {
    id: 'explainable-ml-pipeline-agent',
    addedAt: '2026-05-04',
    category: 'machine_learning',
    title: 'Explainable ML Pipeline Agent',
    githubUrl: 'https://github.com/Abdrakib/Explainable_ML-Pipeline-Agent',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/explainable-ml-pipeline-analysis-agent',
    tags: ['Explainable AI', 'AutoML', 'Pipelines', 'Qwen'],
    modelTech: 'Qwen 2.5 • Scikit-learn • XGBoost • SHAP • Gradio',
    description:
      'Full ML pipeline on tabular CSV data with plain-English explanations for every step—hosted demo via Hugging Face.',
  },
  {
    id: 'visual-analyst-agent',
    addedAt: '2026-05-06',
    category: 'computer_vision',
    title: 'Visual Analyst Agent',
    githubUrl: 'https://github.com/Abdrakib/visual-analyst-agent',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/visual-analyst-agent',
    tags: ['Computer Vision', 'Gemini', 'Streamlit', 'Analytics'],
    modelTech: 'Google Gemini • Streamlit • Plotly',
    description:
      'Analyzes chart, table, and dashboard images: trend analysis, structured extraction, and interactive insights.',
  },
  {
    id: 'speech-emotion-recognition',
    addedAt: '2026-04-18',
    category: 'nlp_audio',
    title: 'Speech Emotion Recognition (RAVDESS)',
    githubUrl: 'https://github.com/Abdrakib/Speech-emotion-recognition',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/Speech-emotion-demo',
    tags: ['Audio ML', 'HuBERT', 'Gradio', 'RAVDESS'],
    modelTech: 'HuBERT • RAVDESS • Gradio',
    description: 'Fine-tuned HuBERT for speech emotion recognition—upload or record audio in the live Gradio demo.',
  },
  {
    id: 'ai-cs-tutor',
    addedAt: '2025-11-20',
    category: 'deployment',
    title: 'AI Computer Science Tutor',
    githubUrl: 'https://github.com/Abdrakib/ai-cs-tutor',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/ai-computer-science-tutor',
    tags: ['AI', 'Retrieval', 'Web Search', 'Education'],
    modelTech: 'RAG • Web Search • Programming Q&A',
    description: 'AI-powered CS tutor using retrieval and web search to answer programming and CS questions.',
  },
  {
    id: 'pgai-voice-challenge',
    addedAt: '2026-09-07',
    category: 'nlp_audio',
    title: 'PGAI Voice Challenge',
    githubUrl: 'https://github.com/Abdrakib/pgai-voice-challenge',
    tags: ['Voice AI', 'OpenAI Realtime', 'Twilio', 'FastAPI'],
    modelTech: 'OpenAI Realtime • Twilio Media Streams • FastAPI',
    description:
      'Outbound voice harness that role-plays a patient, calls a clinic receptionist agent, and records transcripts to surface bugs.',
  },
  {
    id: 'citation-verifier',
    addedAt: '2026-07-23',
    category: 'deployment',
    title: 'Citation Verifier',
    demoUrl: 'https://chromewebstore.google.com/detail/citation-verifier-%E2%80%94-paper/aghfbocdlddehhmjfdndgmnjalaiahmk',
    tags: ['Chrome Extension', 'Research', 'Gemini', 'NLP'],
    modelTech: 'Gemini • CrossRef • DataCite • Semantic Scholar',
    description:
      'Chrome extension that scores research citations from 0–100 as you browse and flags papers that look fabricated.',
  },
  {
    id: 'legal-guardian',
    addedAt: '2026-07-22',
    category: 'deployment',
    title: 'Legal Guardian',
    githubUrl: 'https://github.com/Abdrakib/legal-guardian',
    tags: ['NLP', 'RAG', 'Gemini', 'FastAPI'],
    modelTech: 'Gemini • pgvector RAG • FastAPI • Supabase',
    description:
      'Contract analysis app that flags risky clauses, scores overall risk, and drafts negotiation language with a downloadable PDF report.',
  },
  {
    id: 'forex-trading-bot',
    addedAt: '2026-07-14',
    category: 'machine_learning',
    title: 'Autonomous Forex Trading Bot',
    githubUrl: 'https://github.com/Abdrakib/forex-trading-bot',
    demoUrl: 'http://198.199.80.67:8501',
    tags: ['Trading', 'Agents', 'Claude', 'Streamlit'],
    modelTech: 'Claude • OANDA • SMC • Streamlit',
    description:
      'Always-on forex bot that routes setups through five strategies, asks Claude for a trade decision, and manages risk on OANDA.',
  },
  {
    id: 'job-agent',
    addedAt: '2026-07-09',
    category: 'deployment',
    title: 'Autonomous Job Agent',
    githubUrl: 'https://github.com/Abdrakib/job-agent',
    tags: ['Agents', 'Claude', 'Automation', 'Streamlit'],
    modelTech: 'Claude • JSearch • Gmail API • Streamlit',
    description:
      'Agent that finds AI/ML jobs, scores them against a resume, writes tailored applications, and tracks replies from Gmail.',
  },
  {
    id: 'interactive-explainer',
    addedAt: '2026-07-08',
    category: 'deployment',
    title: 'Interactive Explainer',
    githubUrl: 'https://github.com/Abdrakib/interactive-explainer',
    tags: ['Education', 'Gemini', 'FastAPI', 'Simulations'],
    modelTech: 'Gemini 2.5 Flash • FastAPI • Interactive HTML',
    description:
      'Turns a question or PDF into a magazine-style lesson with live simulations, prediction prompts, and a closing memory quiz.',
  },
  {
    id: 'ml-research-assistant',
    addedAt: '2026-05-21',
    category: 'deployment',
    title: 'ML Research Assistant',
    githubUrl: 'https://github.com/Abdrakib/ml-research-assistant',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/ml-research-assistant',
    tags: ['Research', 'Qwen', 'Gradio', 'ArXiv'],
    modelTech: 'Qwen2.5-7B • Gradio • Tool routing',
    description:
      'Research assistant that routes plain-English questions to ArXiv, model benchmarks, an LLM leaderboard, and a live AI news feed.',
  },
  {
    id: 'ai-datascience-agent',
    addedAt: '2026-05-04',
    category: 'machine_learning',
    title: 'AI Data Science Agent',
    githubUrl: 'https://github.com/Abdrakib/ai_datascience_agent',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/ai-data-science-agent',
    tags: ['AutoML', 'Claude', 'SHAP', 'Streamlit'],
    modelTech: 'Claude • scikit-learn • XGBoost • Optuna • SHAP',
    description:
      'Drop in a CSV and a goal in plain English. The agent runs EDA, training, tuning, and SHAP, then exports a shareable report.',
  },
]

function cmpFeaturedByDateNewestFirst(a, b) {
  const ta = new Date(a.addedAt || 0).getTime()
  const tb = new Date(b.addedAt || 0).getTime()
  return tb - ta
}

/** Newest `addedAt` first—use this in the UI instead of iterating `featuredProjects` directly. */
export function getFeaturedProjectsForDisplay() {
  return [...featuredProjects].sort(cmpFeaturedByDateNewestFirst)
}
