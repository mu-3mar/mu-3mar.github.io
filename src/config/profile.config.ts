/**
 * Personal & Profile Information Configuration
 * 
 * Edit your details, headline, summary, contact channels, and resume link here.
 * Any updates here automatically update the Navbar, Hero, About page, Contact page, and Footer.
 */

export interface ProfileConfig {
  name: string
  firstName: string
  initials: string
  title: string
  role: string
  headline: {
    lineOne: string
    highlightWord: string
    lineTwo: string
  }
  heroSubtitle: string
  heroSummary: string
  aboutSummary: string
  aboutPillars: string[]
  technologiesSummary: string
  contact: {
    email: string
    phone: string
    phoneHref: string
    heading: string
    subheading: string
  }
  socials: {
    github: string
    linkedin: string
    kaggle: string
    docker: string
    twitter?: string
  }
  resume: {
    url: string
    downloadFilename: string
    label: string
  }
}

export const profileConfig: ProfileConfig = {
  name: 'Muhammad Ammar',
  firstName: 'Muhammad',
  initials: 'MA',
  title: 'Junior AI/ML Engineer',
  role: 'Junior AI/ML Engineer',

  headline: {
    lineOne: 'I build',
    highlightWord: 'intelligent',
    lineTwo: 'systems.',
  },

  heroSubtitle: 'From Data to Deployed ML Models',
  heroSummary:
    'I build end-to-end machine learning solutions across classification, regression, and computer vision — from data understanding, exploratory analysis, and preprocessing to model development, evaluation, and deployment.',

  aboutSummary:
    'Computer Science graduate (2026) and Junior AI/ML Engineer with hands-on experience in data science, machine learning, and deep learning. I work across the end-to-end ML lifecycle, from data understanding, exploratory data analysis, and preprocessing to feature engineering, model development, and evaluation. My experience includes predictive modeling with Scikit-learn and XGBoost, deep learning and computer vision with PyTorch and YOLO, and model optimization and deployment using ONNX, TensorRT, FastAPI, and Docker.',

  aboutPillars: [
    'Computer vision',
    'End-to-end machine learning solutions',
    'Data preprocessing and feature engineering',
    'Model deployment and FastAPI integrations',
  ],

  technologiesSummary:
    'Python, SQL, NumPy, Pandas, Matplotlib, Scikit-learn, PyTorch, YOLO, ONNX, TensorRT, FastAPI, Docker, Git, GitHub, Linux',

  contact: {
    email: 'i.muhamad.amar@gmail.com',
    phone: '+20 104 432 2560',
    phoneHref: 'tel:+201044322560',
    heading: 'Get in touch',
    subheading: 'Want to chat about a project, research idea, or engineering opportunity?',
  },

  socials: {
    github: 'https://github.com/mu-3mar',
    linkedin: 'https://linkedin.com/in/mu-3mar',
    kaggle: 'https://www.kaggle.com/mohamedsayedamarmsa',
    docker: 'https://hub.docker.com/u/mu3mar',
  },

  resume: {
    url: '/Muhammad_Ammar_Machine_Learning_Engineer_Resume.pdf',
    downloadFilename: 'Muhammad_Ammar_Machine_Learning_Engineer_Resume.pdf',
    label: 'Download CV',
  },
}
