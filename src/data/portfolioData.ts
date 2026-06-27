export interface Project {
  id: string;
  title: string;
  tech: string[];
  description: string[];
  github: string;
  demo?: string;
  image?: string;
}

export const profileInfo = {
  name: "Siddham Shah",
  avatar: "https://avatars.githubusercontent.com/u/98964854?v=4",
  education: "B.Tech in Computer Engineering @ NMIMS, Mumbai (2021 – 2027)",
  bio: "I am a passionate Software Engineer and AI enthusiast specializing in Computer Vision, Deep Learning, and Full-Stack Development. I enjoy building innovative solutions—from real-time deepfake detectors to autonomous robotics for disaster management—and transforming complex problems into scalable applications.",
  email: "siddhamshah972@gmail.com",
  phone: "+91 8291714696",
  github: "https://github.com/SiddhamShah972",
  linkedin: "https://linkedin.com/in/siddhamshah972",
};

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "C", "C++", "Java", "C#", "HTML5", "CSS3", "SQL"],
  frameworks: ["React.js", "Node.js", "Tailwind CSS", "Vite", "Streamlit", "OpenCV", "DeepFace"],
  tools: ["Git", "GitHub", "MySQL", "MongoDB", "REST APIs", "Figma", "Arduino", "IR/Ultrasonic Sensors", "Google Gemini API"],
  domains: ["Computer Vision", "NLP", "Deep Learning (CNN)", "Full-Stack Web Development", "Robotics & Embedded Systems", "UI/UX Design"]
};

export const projects: Record<string, Project> = {
  "project-alpha": {
    id: "project-alpha",
    title: "Face Recognition Attendance System",
    tech: ["Python", "OpenCV", "DeepFace", "MySQL"],
    description: [
      "Built real-time face recognition system using Haar cascades and DeepFace (VGG-Face) for identity verification of 50+ registered users.",
      "Automated attendance logging with MySQL, storing timestamps and snapshots; eliminated manual tracking entirely."
    ],
    github: "https://github.com/SiddhamShah972/Face_Recognition"
  },
  "project-beta": {
    id: "project-beta",
    title: "BioFlow Insight – Health Analytics Dashboard",
    tech: ["TypeScript", "React", "Tailwind CSS", "Vite"],
    description: [
      "Developed responsive health analytics web app with interactive data visualizations, modular React + TypeScript architecture, and Tailwind CSS for mobile-first design."
    ],
    github: "https://github.com/SiddhamShah972/BioFlow-Insight"
  },
  "project-deepfake": {
    id: "project-deepfake",
    title: "Deepfake Detection System",
    tech: ["Python", "OpenCV", "TensorFlow", "CNN"],
    description: [
      "Engineered CNN-based deepfake detector using transfer learning with OpenCV preprocessing pipeline; achieved 90%+ precision on video frame classification."
    ],
    github: "https://github.com/SiddhamShah972/Deepfake-Detection"
  },
  "project-ugv": {
    id: "project-ugv",
    title: "UGV-Based Surveillance for Disaster Management",
    tech: ["Arduino", "Sensors", "Swarm AI"],
    description: [
      "Co-developed autonomous UGV framework with Bio-Inspired Terrain Adaptation achieving 92% improvement in survivor detection.",
      "Published research paper on adaptive route planning and energy-aware scheduling for first responders."
    ],
    github: "https://github.com/SiddhamShah972/UGV-Surveillance" 
  },
  "project-rc": {
    id: "project-rc",
    title: "Multi-Mode RC Robot",
    tech: ["Arduino Uno", "Motors", "IR Sensors", "Ultrasonic Sensors"],
    description: [
      "Built physical robot with 3 modes (RC control, line-following, edge/wall avoidance).",
      "Designed motor driver circuits and Arduino firmware for real-time sensor fusion and mode switching."
    ],
    github: "https://github.com/SiddhamShah972"
  },
  "project-sentiment": {
    id: "project-sentiment",
    title: "Sentiment Analysis Tool",
    tech: ["Python", "NLTK", "Streamlit"],
    description: [
      "Developed NLP sentiment classifier with tokenization and TF-IDF pipelines.",
      "Deployed via Streamlit for real-time text analysis."
    ],
    github: "https://github.com/SiddhamShah972"
  },
  "project-outreachiq": {
    id: "project-outreachiq",
    title: "OutReachIQ",
    tech: ["TypeScript", "React", "Node.js"],
    description: [
      "A smart outreach and engagement tool built to streamline communication and automate follow-ups."
    ],
    github: "https://github.com/SiddhamShah972/OutReachIQ"
  },
  "project-healthfirst": {
    id: "project-healthfirst",
    title: "HealthFirst",
    tech: ["JavaScript", "React", "Express"],
    description: [
      "A healthcare management application focused on user wellness tracking and medical records accessibility."
    ],
    github: "https://github.com/SiddhamShah972/HealthFirst"
  }
};
