// Skills.jsx
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaDatabase,
  FaPython,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaRobot,
  FaProjectDiagram,
  FaSearch,
  FaStream
} from 'react-icons/fa';
import { SiFastapi, SiRedis, SiPostman } from 'react-icons/si';
import pythonpic from '../assets/Python.png';
import reactpic from '../assets/react.png';
import sqlitepic from '../assets/sqlite.jpg';

import 'aos/dist/aos.css';
import AOS from 'aos';
import { useEffect } from 'react';

const frontendSkills = [
  { name: 'HTML', level: 90, icon: <FaHtml5 color="#e34c26" /> },
  { name: 'JavaScript', level: 85, icon: <FaJsSquare color="#f0db4f" /> },
  { name: 'React', level: 80, icon: <FaReact color="#61DBFB" /> },
  { name: 'Bootstrap', level: 75, icon: <FaCss3Alt color="#7952B3" /> }
];

const backendSkills = [
  { name: 'Python', level: 85, icon: <FaPython color="#3776AB" /> },
  { name: 'FastAPI', level: 82, icon: <SiFastapi color="#009688" /> },
  { name: 'MySQL', level: 70, icon: <FaDatabase color="#00758F" /> },
  { name: 'Redis', level: 70, icon: <SiRedis color="#DC382D" /> },
  { name: 'Docker', level: 70, icon: <FaDocker color="#2496ED" /> },
  { name: 'Git & GitHub', level: 88, icon: <FaGitAlt color="#f1502f" /> },
  { name: 'Postman', level: 75, icon: <SiPostman color="#FF6C37" /> }
];

const aiSkills = [
  { name: 'LangChain & LangGraph', level: 78, icon: <FaProjectDiagram color="#0BC1C4" /> },
  { name: 'Agentic AI (ReAct)', level: 75, icon: <FaRobot color="#0BC1C4" /> },
  { name: 'AWS Bedrock', level: 70, icon: <FaAws color="#FF9900" /> },
  { name: 'RAG & Hybrid Search', level: 85, icon: <FaSearch color="#0BC1C4" /> },
  { name: 'FAISS, ChromaDB, Pinecone', level: 75, icon: <FaDatabase color="#0BC1C4" /> },
  { name: 'SSE Streaming', level: 70, icon: <FaStream color="#0BC1C4" /> }
];

const certifications = [
  {
    name: 'AWS Certified AI Practitioner',
    note: 'Amazon Web Services',
    icon: <FaAws color="#FF9900" size={40} />
  },
  {
    name: 'AWS Certified Developer - Associate',
    note: 'Amazon Web Services',
    icon: <FaAws color="#FF9900" size={40} />
  },
  {
    name: 'Python Programming',
    link: 'https://certificates.ccbp.in/intensive/programming-foundations?id=WNRFFAPVQG',
    image: pythonpic
  },
  {
    name: 'React JS',
    link: 'https://certificates.ccbp.in/intensive/react-js?id=QTWSDILTEZ',
    image: reactpic
  },
  {
    name: 'SQLite',
    link: 'https://certificates.ccbp.in/intensive/introduction-to-databases?id=RIKBNBOOHE',
    image: sqlitepic
  }
];

function ColumnHeading({ title, width = '60px' }) {
  return (
    <div>
      <h4 className="mb-0" style={{ color: '#ffffff' }}>{title}</h4>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <hr
          style={{
            border: 'none',
            height: '3px',
            backgroundColor: '#ffffff',
            width,
            boxShadow: '0 0 10px #ffffff',
            marginBottom: '40px'
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const renderSkillBlock = (skillsArray) =>
    skillsArray.map(({ name, level, icon }, index) => (
      <div className="skill-item mb-3" key={name} data-aos="fade-up" data-aos-delay={index * 100}>
        <div className="d-flex align-items-center gap-3">
          <div className="skill-icon">{icon}</div>
          <div className="skill-info w-100">
            <span>{name}</span>
            {level !== undefined && (
              <div className="progress skill-bar mt-2 position-relative">
                <div className="progress-bar bg-info" style={{ width: `${level}%` }}></div>
                <span className="progress-label text-info fw-bold" style={{ left: `${level}%` }}>
                  {level}%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    ));

  return (
    <section id="Skills&Cert" style={{ scrollMarginTop: '80px' }} className="section pt-0 bg-dark text-light">
      <div className="container">
        <div className="row gx-5 gy-4">
          <div className="col-12 col-md-6 col-lg-3 text-center">
            <ColumnHeading title="GenAI & RAG" />
            <br />
            <div className="skills-grid">{renderSkillBlock(aiSkills)}</div>
          </div>

          <div className="col-12 col-md-6 col-lg-3 text-center">
            <ColumnHeading title="BackEnd" />
            <br />
            <div className="skills-grid">{renderSkillBlock(backendSkills)}</div>
          </div>

          <div className="col-12 col-md-6 col-lg-3 text-center">
            <ColumnHeading title="FrontEnd" />
            <br />
            <div className="skills-grid">{renderSkillBlock(frontendSkills)}</div>
          </div>

          <div className="col-12 col-md-6 col-lg-3 text-center">
            <ColumnHeading title="Certifications" />
            <br />
            <div className="cert-list text-start">
              {certifications.map(({ name, note, link, image, icon }, index) => (
                <div className="cert-item mb-4" key={name} data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="d-flex align-items-center gap-3">
                    {image ? <img src={image} alt={name} className="cert-img" /> : <div className="cert-img d-flex align-items-center justify-content-center">{icon}</div>}
                    <div>
                      <h6 className="mb-1">{name}</h6>
                      {link ? (
                        <a href={link} target="_blank" rel="noopener noreferrer" className="text-info">
                          View Certificate
                        </a>
                      ) : (
                        <small className="text-white-50">{note}</small>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
