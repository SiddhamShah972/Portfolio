import React from 'react';
import SplitText from '../Animations/SplitText';
import { profileInfo, skills, projects } from '../../data/portfolioData';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import TextType from '../Animations/TextType';
import LogoLoop from '../Animations/LogoLoop';
import type { LogoItem } from '../Animations/LogoLoop';
import { 
  SiPython, SiJavascript, SiTypescript, SiC, SiCplusplus, SiHtml5, SiMysql, 
  SiReact, SiNodedotjs, SiTailwindcss, SiVite, SiStreamlit, SiOpencv, 
  SiGit, SiGithub, SiMongodb, SiFigma 
} from 'react-icons/si';
import { FaCss3 } from 'react-icons/fa';

interface MessageEmbedProps {
  channel: string;
}

const techLogos: LogoItem[] = [
  { node: <SiPython />, title: "Python" },
  { node: <SiJavascript />, title: "JavaScript" },
  { node: <SiTypescript />, title: "TypeScript" },
  { node: <SiC />, title: "C" },
  { node: <SiCplusplus />, title: "C++" },
  { node: <SiHtml5 />, title: "HTML5" },
  { node: <FaCss3 />, title: "CSS3" },
  { node: <SiMysql />, title: "SQL" },
  { node: <SiReact />, title: "React" },
  { node: <SiNodedotjs />, title: "Node.js" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiVite />, title: "Vite" },
  { node: <SiStreamlit />, title: "Streamlit" },
  { node: <SiOpencv />, title: "OpenCV" },
  { node: <SiGit />, title: "Git" },
  { node: <SiGithub />, title: "GitHub" },
  { node: <SiMongodb />, title: "MongoDB" },
  { node: <SiFigma />, title: "Figma" }
];

const MessageEmbed: React.FC<MessageEmbedProps> = ({ channel }) => {
  const isProject = channel.startsWith('project');
  const project = isProject ? projects[channel] : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', gap: 16, marginBottom: 16, zIndex: 10, position: 'relative' }}
    >
      <img src={profileInfo.avatar} alt="Avatar" style={{ width: 40, height: 40, borderRadius: '50%' }} />
      <div style={{ flex: 1, maxWidth: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
          <span style={{ color: 'var(--text-header)', fontWeight: 600, fontSize: 16 }}>{profileInfo.name}</span>
          <span style={{ backgroundColor: 'var(--brand-color)', color: 'var(--text-pure)', fontSize: 10, padding: '2px 4px', borderRadius: 4, fontWeight: 'bold' }}>APP</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Today at 12:00 PM</span>
        </div>
        
        {/* Message Content */}
        <div style={{ color: 'var(--text-normal)', fontSize: 15, marginBottom: 8, lineHeight: 1.5 }}>
          <TextType 
            text={
              channel === 'welcome' ? `Welcome! I'm ${profileInfo.name}. ${profileInfo.education.split(' @')[0]}.` :
              channel === 'skills' ? "Here are the technologies I work with:" :
              channel === 'experience' ? "My professional journey and background:" :
              isProject ? `Here are the details for ${project?.title}:` :
              channel === 'socials' ? "Connect with me on other platforms:" :
              channel === 'direct-message' ? "Send a message below to chat with my AI assistant!" :
              ""
            }
            typingSpeed={15}
            showCursor={false}
            loop={false}
          />
        </div>

        {/* Discord Rich Embed styling */}
        <div style={{ 
          backgroundColor: 'var(--bg-secondary)', 
          borderLeft: '4px solid var(--brand-color)', 
          borderRadius: '4px', 
          padding: '12px 16px',
          maxWidth: 600,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          backdropFilter: 'blur(5px)',
          overflow: 'hidden'
        }}>
          {isProject && project && (
            <>
              <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-color)', textDecoration: 'none', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 4 }} className="interactive hover-underline">
                {project.title} <ExternalLink size={14} />
              </a>
              <div style={{ color: 'var(--text-normal)', fontSize: 14, lineHeight: 1.4 }}>
                {project.description.map((desc, i) => (
                  <p key={i} style={{ marginBottom: 6 }}>
                    <TextType text={desc} typingSpeed={15} showCursor={false} loop={false} initialDelay={i * 200} />
                  </p>
                ))}
              </div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}
              >
                {project.tech.map(t => (
                  <span key={t} style={{ backgroundColor: 'var(--bg-tertiary)', padding: '2px 6px', borderRadius: 4, fontSize: 12, color: 'var(--text-muted)' }}>{t}</span>
                ))}
              </motion.div>
            </>
          )}

          {channel === 'skills' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              
              <div style={{ height: '60px', position: 'relative', overflow: 'hidden', width: '100%', marginBottom: 8 }}>
                <LogoLoop
                  logos={techLogos}
                  speed={80}
                  direction="left"
                  logoHeight={40}
                  gap={30}
                  hoverSpeed={0}
                  scaleOnHover
                  fadeOut
                  fadeOutColor="transparent"
                />
              </div>

              <div>
                <strong style={{ color: 'var(--text-header)', fontSize: 14 }}>Languages</strong>
                <div style={{ color: 'var(--text-normal)', fontSize: 14, marginTop: 4 }}><TextType text={skills.languages.join(', ')} typingSpeed={15} showCursor={false} loop={false} /></div>
              </div>
              <div>
                <strong style={{ color: 'var(--text-header)', fontSize: 14 }}>Frameworks & Libraries</strong>
                <div style={{ color: 'var(--text-normal)', fontSize: 14, marginTop: 4 }}><TextType text={skills.frameworks.join(', ')} typingSpeed={15} showCursor={false} loop={false} initialDelay={100} /></div>
              </div>
              <div>
                <strong style={{ color: 'var(--text-header)', fontSize: 14 }}>Tools</strong>
                <div style={{ color: 'var(--text-normal)', fontSize: 14, marginTop: 4 }}><TextType text={skills.tools.join(', ')} typingSpeed={15} showCursor={false} loop={false} initialDelay={200} /></div>
              </div>
              <div>
                <strong style={{ color: 'var(--text-header)', fontSize: 14 }}>Domains</strong>
                <div style={{ color: 'var(--text-normal)', fontSize: 14, marginTop: 4 }}><TextType text={skills.domains.join(', ')} typingSpeed={15} showCursor={false} loop={false} initialDelay={300} /></div>
              </div>
            </motion.div>
          )}

          {channel === 'welcome' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ color: 'var(--text-normal)', fontSize: 14, lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <strong style={{ color: 'var(--text-header)' }}>🎓 Education: </strong>
                <TextType text={profileInfo.education} typingSpeed={15} showCursor={false} loop={false} />
              </div>
              <div>
                <strong style={{ color: 'var(--text-header)' }}>💡 About Me: </strong>
                <TextType text={profileInfo.bio} typingSpeed={5} showCursor={false} loop={false} initialDelay={300} />
              </div>
            </motion.div>
          )}

          {channel === 'socials' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ color: 'var(--text-normal)', fontSize: 14 }}>
                GitHub: <a href={profileInfo.github} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-color)', textDecoration: 'none', fontWeight: 500 }} className="interactive hover-underline">{profileInfo.github}</a>
              </div>
              <div style={{ color: 'var(--text-normal)', fontSize: 14 }}>
                LinkedIn: <a href={profileInfo.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-color)', textDecoration: 'none', fontWeight: 500 }} className="interactive hover-underline">{profileInfo.linkedin}</a>
              </div>
              <div style={{ color: 'var(--text-normal)', fontSize: 14 }}>
                Email: <a href={`mailto:${profileInfo.email}`} style={{ color: 'var(--brand-color)', textDecoration: 'none', fontWeight: 500 }} className="interactive hover-underline">{profileInfo.email}</a>
              </div>
            </motion.div>
          )}

          {channel === 'direct-message' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ color: 'var(--text-normal)', fontSize: 14 }}>Or reach out directly:</div>
              <a href={`mailto:${profileInfo.email}`} style={{ color: 'var(--brand-color)', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }} className="interactive">
                <span style={{ fontSize: 18 }}>📧</span> {profileInfo.email}
              </a>
              <a href={`https://wa.me/${profileInfo.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-color)', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }} className="interactive">
                <span style={{ fontSize: 18 }}>📱</span> WhatsApp: {profileInfo.phone}
              </a>
            </motion.div>
          )}

          {channel === 'experience' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ color: 'var(--text-muted)', fontSize: 14, fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="loading-spinner" style={{ width: 16, height: 16, border: '2px solid var(--text-muted)', borderTopColor: 'var(--brand-color)', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }} />
                <SplitText text="Experience data is still loading... Please check back later!" delay={30} duration={0.6} />
              </div>
              <style>{`
                @keyframes spin {
                  to { transform: rotate(360deg); }
                }
              `}</style>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageEmbed;
