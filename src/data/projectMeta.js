/**
 * Extra metadata for projects displayed in Lab Mode and the Case Study Modal.
 * Keys must match GitHub repo names exactly.
 *
 * Add entries for projects you want to showcase with detailed info.
 */
export const projectMeta = {
  'brain-tumor-ai-app': {
    overview:
      'Brain MRI AI application for tumor classification with Grad-CAM explainability, confidence scoring, and production deployment.',
    problem:
      'Medical imaging diagnosis requires interpretable AI that clinicians can trust. Standard classifiers lack visibility into model reasoning.',
    approach:
      'Built EfficientNetB0-based binary classifier with Grad-CAM overlay, uncertain prediction handling (<60% confidence), and full-stack deployment on Vercel + Render.',
    results:
      'Production-ready app with explainable predictions, PDF export, and live demo. Handles JPEG/PNG validation and request traceability.',
    techStack: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Vercel', 'Render'],
    dataset: 'Brain MRI (public benchmarks)',
    model: 'EfficientNetB0 + custom head',
    metrics: {
      'Binary Acc': '—',
      'Grad-CAM': 'Enabled',
    },
    highlights: ['Explainable AI', 'Production deployment', 'Grad-CAM overlay', 'PDF export'],
    githubUrl: 'https://github.com/Abdrakib/brain-tumor-ai-app',
    demoUrl: 'https://ai-ml-portfolio-theta.vercel.app',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'credit-risk-predictor': {
    overview:
      'ML web app predicting customer credit default risk with an interactive form, risk visualization, and explainability panel.',
    problem:
      'Lenders need fast, interpretable credit risk assessment for loan applicants.',
    approach:
      'Trained scikit-learn model with financial features; deployed FastAPI backend and dark-theme UI with tooltips and prediction history.',
    results:
      'Production-ready API with Low/Medium/High risk classification, color-coded results, and rule-based explainability.',
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'Render'],
    dataset: 'Consumer credit data',
    model: 'Scikit-learn classifier',
    metrics: { Risk: 'Low / Medium / High' },
    highlights: ['Interactive form', 'Risk visualization', 'Explainability panel', 'Prediction history'],
    githubUrl: 'https://github.com/Abdrakib/credit-risk-predictor',
    demoUrl: 'https://credit-risk-predictor-mpt9.onrender.com',
    reportUrl: null,
    notebookUrl: 'https://github.com/Abdrakib/credit-risk-predictor/blob/main/Customer_Credit_Risk_Prediction_Project%20(1).ipynb',
    demoImages: [],
  },
  'Explainable_ML-Pipeline-Agent': {
    overview:
      'End-to-end ML pipeline on tabular data with plain-English explanations for preprocessing, model choice, and predictions.',
    problem:
      'Users need to trust ML workflows: black-box pipelines are hard to audit and learn from.',
    approach:
      'Combines AutoML-style model search (scikit-learn, XGBoost, LightGBM, etc.) with Qwen 2.5 explanations and SHAP-style interpretability; Gradio UI on Hugging Face.',
    results: 'Interactive demo: upload CSV, run pipeline, read per-step explanations.',
    techStack: ['Python', 'Gradio', 'Transformers', 'Qwen', 'Scikit-learn', 'XGBoost', 'SHAP', 'Pandas'],
    dataset: 'User-uploaded CSV (tabular)',
    model: 'Ensemble / AutoML selection + Qwen for narration',
    metrics: {},
    highlights: ['Plain-English steps', 'Tabular AutoML', 'Hosted Space'],
    githubUrl: 'https://github.com/Abdrakib/Explainable_ML-Pipeline-Agent',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/explainable-ml-pipeline-analysis-agent',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'visual-analyst-agent': {
    overview:
      'Streamlit app that reads chart, table, and dashboard images and returns structured analysis with Gemini.',
    problem: 'Quick, repeatable insight from screenshots of dashboards without manual transcription.',
    approach:
      'Uses Google Gemini for multimodal understanding; extracts data, summarizes trends, and rebuilds interactive Plotly charts.',
    results: 'Live Hugging Face demo for upload, chat follow-up, and HTML export.',
    techStack: ['Python', 'Streamlit', 'Google Gemini', 'Plotly', 'Pandas'],
    dataset: 'User images (charts / tables / dashboards)',
    model: 'Gemini 2.5 Flash (multimodal)',
    metrics: {},
    highlights: ['Chart & table images', 'Interactive redraw', 'Q&A on same image'],
    githubUrl: 'https://github.com/Abdrakib/visual-analyst-agent',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/visual-analyst-agent',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'ai-cs-tutor': {
    overview:
      'AI-powered computer science tutor using retrieval and web search to answer programming and CS questions.',
    problem: 'Students need on-demand help with programming and computer science concepts.',
    approach:
      'Combines retrieval-augmented generation with web search to provide accurate, context-aware answers.',
    results: 'Interactive tutor for programming questions and CS topics.',
    techStack: ['Python', 'RAG', 'Web Search', 'AI/LLM'],
    dataset: null,
    model: null,
    metrics: {},
    highlights: ['Retrieval-augmented', 'Web search', 'Programming Q&A'],
    githubUrl: 'https://github.com/Abdrakib/ai-cs-tutor',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/ai-computer-science-tutor',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'ai_datascience_agent': {
    overview:
      'Claude-powered AutoML agent: drop in any CSV, describe your goal in plain English, and run EDA through model training, Optuna tuning, SHAP, and exportable reports.',
    problem:
      'Tabular ML workflows are repetitive; practitioners need an intelligent assistant that can plan and execute pipelines without hand-writing every step.',
    approach:
      'Anthropic Claude tool-use orchestrates EDA, preprocessing, multi-model CV, hyperparameter search, and SHAP—with a Streamlit UI and inference tab for saved models.',
    results:
      'End-to-end agent with shareable HTML reports, model bundles, and hosted demos on Streamlit Cloud and Hugging Face.',
    techStack: ['Python', 'Streamlit', 'Anthropic Claude', 'scikit-learn', 'XGBoost', 'LightGBM', 'Optuna', 'SHAP'],
    dataset: 'User CSV (any tabular domain)',
    model: 'LogReg / RF / XGBoost / LightGBM (task-selected)',
    metrics: { Pipeline: 'EDA → train → tune → SHAP' },
    highlights: ['Claude tool use', 'AutoML pipeline', 'SHAP explainability', 'Streamlit + HF Space'],
    githubUrl: 'https://github.com/Abdrakib/ai_datascience_agent',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/ai-data-science-agent',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'gpt-from-scratch': {
    overview:
      'GPT-2 (124M) trained from scratch on TinyStories: tokenization, PyTorch training loop, validation, checkpoints, optional Alpaca tuning, and Hugging Face Hub deployment.',
    problem: 'Understanding the full LLM stack from data to deployed weights.',
    approach:
      'Hugging Face datasets + Transformers, cosine schedule with warmup, gradient clipping, periodic validation and checkpointing; model pushed to Hub for browser generation.',
    results: 'Best validation loss ~1.13 (Phase 1); live generation via Hugging Face model card.',
    techStack: ['Python', 'PyTorch', 'Transformers', 'Datasets', 'Hugging Face Hub', 'Colab'],
    dataset: 'karpathy/tinystories-gpt4-clean (1M stories)',
    model: 'GPT2LMHeadModel 124M',
    metrics: { 'Val loss (best)': '1.1295' },
    highlights: ['Trained from scratch', '124M params', 'HF Hub demo', 'Instruction tuning phase'],
    githubUrl: 'https://github.com/Abdrakib/gpt-from-scratch',
    demoUrl: 'https://huggingface.co/Abdourakib/tinystories-gpt2-124m',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'Speech-emotion-recognition': {
    overview:
      'Gradio app for speech emotion recognition using a fine-tuned HuBERT model on RAVDESS—upload audio or use the microphone.',
    problem: 'Infer emotion from short speech clips for HCI and analysis use cases.',
    approach:
      'HuBERT sequence classification, Wav2Vec2 feature extractor, 16 kHz mono, 4 s window; deployed as a Hugging Face Space.',
    results: 'Eight emotion classes with confidence scores and top-3 display in the UI.',
    techStack: ['Python', 'Gradio', 'Transformers', 'PyTorch', 'Hugging Face Spaces'],
    dataset: 'RAVDESS',
    model: 'HuBERT fine-tuned',
    metrics: { Classes: '8 emotions' },
    highlights: ['Live Gradio demo', 'Upload + mic', 'HuBERT', 'RAVDESS'],
    githubUrl: 'https://github.com/Abdrakib/Speech-emotion-recognition',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/Speech-emotion-demo',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'pgai-voice-challenge': {
    overview:
      'Outbound voice harness that calls a clinic receptionist agent, role-plays a patient, and saves recordings plus transcripts so bugs in the agent are easy to find.',
    problem:
      'Voice agents fail in ways text tests miss: barge-in, mishearing, and dropped context only show up on a real phone call.',
    approach:
      'Twilio places the call and streams audio over Media Streams. A FastAPI bridge relays frames to the OpenAI Realtime API, which speaks as the patient from a scenario file.',
    results:
      'Each call writes a dual-channel recording, a timestamped transcript of both sides, and the scenario that drove the persona.',
    techStack: ['Python', 'FastAPI', 'Twilio', 'OpenAI Realtime', 'WebSockets'],
    dataset: 'Scenario JSON personas',
    model: 'OpenAI Realtime (speech-to-speech)',
    metrics: { Audio: 'G.711 μ-law', Capture: 'Both sides' },
    highlights: ['Live phone calls', 'Barge-in handling', 'Transcript artifacts'],
    githubUrl: 'https://github.com/Abdrakib/pgai-voice-challenge',
    demoUrl: null,
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'legal-guardian': {
    overview:
      'Contract analysis tool for freelancers and small businesses. Upload a PDF and get a plain-English risk report in about 30 seconds.',
    problem:
      'Freelancers sign NDAs, SaaS terms, and freelance agreements without a fast way to see which clauses are risky.',
    approach:
      'A seven-step pipeline classifies the contract, extracts clauses, scores risk, compares them to a RAG library, and drafts negotiation language. Gemini writes the analysis; Postgres and pgvector store the clause library.',
    results:
      'Risk scores, missing-clause checks, and a downloadable PDF report, with legal, business, or simple reading modes.',
    techStack: ['Python', 'FastAPI', 'Gemini', 'PostgreSQL', 'pgvector', 'Supabase', 'WeasyPrint'],
    dataset: 'Curated NDA, freelance, SaaS, lease, and employment clauses',
    model: 'Gemini + sentence-transformers RAG',
    metrics: { Pipeline: '7 steps' },
    highlights: ['Clause risk scores', 'Negotiation drafts', 'PDF report'],
    githubUrl: 'https://github.com/Abdrakib/legal-guardian',
    demoUrl: null,
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'forex-trading-bot': {
    overview:
      'Autonomous forex system that scans currency pairs, picks one of five strategies, and asks Claude for a BUY, SELL, or HOLD before OANDA executes.',
    problem:
      'A single strategy fails when the market regime changes. The bot needs to switch approach and still cap risk.',
    approach:
      'Every 15 minutes it checks the calendar and news, reads structure with Smart Money Concepts, routes the setup to trend, mean-reversion, breakout, SMC, or news-fade, then validates Claude’s decision against risk rules.',
    results:
      'Live Streamlit dashboard on a DigitalOcean server, with Telegram alerts, SQLite logs, and a feedback loop on closed trades.',
    techStack: ['Python', 'Claude', 'OANDA', 'Streamlit', 'SQLite', 'DigitalOcean'],
    dataset: 'Live OANDA prices and economic calendar',
    model: 'Claude decision layer over five rule strategies',
    metrics: { 'Open trades': 'Max 3', 'Min R:R': '1:2' },
    highlights: ['Five strategies', 'Dynamic position size', 'Live dashboard'],
    githubUrl: 'https://github.com/Abdrakib/forex-trading-bot',
    demoUrl: 'http://198.199.80.67:8501',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'job-agent': {
    overview:
      'Autonomous agent that discovers AI/ML jobs, scores them against a resume, writes tailored applications, and watches Gmail for replies.',
    problem:
      'Applying well means a different resume and cover letter for every role, which does not scale if you do it by hand.',
    approach:
      'JSearch pulls listings, Claude scores fit from 0–100, a project bank picks relevant work for the resume, and Greenhouse or Lever receives the application. Gmail classification flags interview requests.',
    results:
      'SQLite tracker and a Streamlit dashboard for status, follow-ups, and application history.',
    techStack: ['Python', 'Claude', 'Streamlit', 'Gmail API', 'SQLite', 'JSearch'],
    dataset: 'Live job listings and a personal resume',
    model: 'Claude scoring and cover-letter passes',
    metrics: {},
    highlights: ['Match scoring', 'Tailored resumes', 'Inbox monitoring'],
    githubUrl: 'https://github.com/Abdrakib/job-agent',
    demoUrl: null,
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'interactive-explainer': {
    overview:
      'Learning tool that turns a question or a PDF into a magazine-style page with simulations, prediction questions, and a memory quiz.',
    problem:
      'Reading a long explanation is passive. Learners remember more when they predict an outcome and then try it.',
    approach:
      'Gemini picks the main concepts and a FastAPI builder assembles HTML sections: hero images, slider simulations, discovery moments, a per-section tutor, and a scored recap.',
    results:
      'Preview in the browser, download the page as HTML, and switch reading level and language.',
    techStack: ['Python', 'FastAPI', 'Gemini', 'JavaScript', 'HTML'],
    dataset: 'User question or uploaded PDF',
    model: 'Gemini 2.5 Flash',
    metrics: { Simulations: '8 types' },
    highlights: ['PDF to lesson', 'Live simulations', 'Memory quiz'],
    githubUrl: 'https://github.com/Abdrakib/interactive-explainer',
    demoUrl: null,
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'ml-research-assistant': {
    overview:
      'Research assistant for ML engineers. Ask in plain English and it routes the question to papers, benchmarks, a model leaderboard, or the news.',
    problem:
      'Comparing models means jumping between ArXiv, Papers With Code, Hugging Face, and news sites.',
    approach:
      'A Gradio app with Qwen2.5-7B and a keyword router fires one of 17 tools, including ArXiv search, an LLM leaderboard, and a live AI news feed.',
    results:
      'Hosted Hugging Face Space with chat history, tool toggles, and clickable news headlines.',
    techStack: ['Python', 'Gradio', 'Qwen', 'Hugging Face Spaces', 'ArXiv'],
    dataset: 'ArXiv, Hugging Face model cards, news feeds',
    model: 'Qwen2.5-7B',
    metrics: { Tools: '17' },
    highlights: ['ArXiv search', 'LLM leaderboard', 'Live news feed'],
    githubUrl: 'https://github.com/Abdrakib/ml-research-assistant',
    demoUrl: 'https://huggingface.co/spaces/Abdourakib/ml-research-assistant',
    reportUrl: null,
    notebookUrl: null,
    demoImages: [],
  },
  'AI_ML-Portfolio': {
    overview:
      '50+ Jupyter notebook learning experiments covering Machine Learning, Deep Learning, Computer Vision, NLP, and Data Science. Focused on hands-on learning (no deployed apps—see Featured Projects for those).',
    problem: 'Hands-on learning and experimentation across AI/ML domains.',
    approach:
      'Organized notebooks by domain (01–07 folders) with step-by-step implementations, datasets, and explanations. Ready for Colab or Jupyter.',
    results: 'Portfolio of experiments and learning projects across ML, CV, NLP, and more.',
    techStack: ['Python', 'Jupyter', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas'],
    dataset: 'Various (see notebooks)',
    model: 'Various',
    metrics: {},
    highlights: ['50+ notebooks', 'Multi-domain', 'Colab-ready'],
    githubUrl: 'https://github.com/Abdrakib/AI_ML-Portfolio',
    demoUrl: null,
    reportUrl: null,
    notebookUrl: 'https://github.com/Abdrakib/AI_ML-Portfolio',
    demoImages: [],
  },
}

/**
 * Get meta for a repo by name. Handles underscores/dashes.
 */
export function getProjectMeta(repoName) {
  return projectMeta[repoName] || projectMeta[repoName.replace(/-/g, '_')] || null
}
