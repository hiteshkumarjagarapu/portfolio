const projects = [
  {
    title: 'AI Document Assistant',
    tech: 'FastAPI, LangChain, ChromaDB, BM25, CrossEncoder, Groq, Redis, Docker',
    desc: 'Production RAG app with multi-format upload (PDF, Word, PPT). Hybrid search (ChromaDB + BM25 with RRF) and CrossEncoder re-ranking, SSE streaming responses, Redis caching and JWT auth.',
    link: 'https://github.com/hiteshkumarjagarapu/ai-doc-assist',
    cta: 'View on GitHub'
  },
  {
    title: 'Agentic AI Assistant',
    tech: 'FastAPI, LangGraph, ReAct, Groq, Redis, Docker',
    desc: 'Multi-tool AI agent built on a LangGraph StateGraph with the ReAct pattern and 5 tools via function calling. SSE streaming of thinking, tool and token events, conversation memory and rate limiting.',
    link: 'https://github.com/hiteshkumarjagarapu/agentic-ai-assist',
    cta: 'View on GitHub'
  },
  {
    title: 'Bedrock AI Bot',
    tech: 'FastAPI, AWS Bedrock, Pinecone, MySQL, Redis, Docker',
    desc: 'Cloud-native RAG using AWS Bedrock (Claude Haiku) with Amazon Titan Embeddings V2 and Pinecone serverless. Hybrid retrieval (Pinecone + BM25 with RRF) and streamed responses.',
    link: 'https://github.com/hiteshkumarjagarapu/bedrock-ai-bot',
    cta: 'View on GitHub'
  },
  {
    title: 'Jobby App',
    tech: 'React, Bootstrap, CSS, JavaScript',
    desc: 'A comprehensive job search application built with React.',
    link: 'https://hiteshjobby.ccbp.tech/'
  },
  {
    title: 'Portfolio',
    tech: 'React, Vite, CSS, Bootstrap, React Icons, AOS Animations',
    desc: 'This personal portfolio, showcasing skills, certifications and projects.',
    link: 'https://hiteshkumarjportfolio.netlify.app/'
  },
  {
    title: 'To-Do App',
    tech: 'JavaScript, CSS, Responsive layout, Bootstrap',
    desc: 'A task management app designed to make life easier.',
    link: 'https://hiteshtodo.ccbp.tech/'
  },
  {
    title: 'BMI Calculator',
    tech: 'JavaScript, CSS, Bootstrap, Local storage',
    desc: 'A BMI calculator built with JavaScript and Bootstrap.',
    link: 'https://hiteshbmi.ccbp.tech/'
  },
  {
    title: 'Emoji Game',
    tech: 'JavaScript, Bootstrap, CSS',
    desc: 'An interactive emoji game built with JavaScript and Bootstrap.',
    link: 'https://hiteshemoji.ccbp.tech/'
  }
];

export default function Projects() {
  return (
    <section id="Projects" className="section pt-0  bg-dark text-light">
      <div className="container">
        <div>
          <h2 className="text-center mb-1 fs-bold" style={{ color: '#ffffff' }}>Projects</h2>

          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <hr
              style={{
                border: 'none',
                height: '3px',
                backgroundColor: '#ffffff',
                width: '100px',
                boxShadow: '0 0 10px #ffffff',
                marginBottom: '40px'
              }}
            />
          </div>
        </div>

        <div className="row gy-4">
          {projects.map((p, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-4" key={p.title} data-aos="zoom-in-up" data-aos-delay={index * 100}>
              <div className="project-card p-4 rounded-9 h-100">
                <h4 className="project-title" style={{ color: '#00ffff' }}>{p.title}</h4>
                <p className="mb-1"><strong>Tech Stack:</strong> {p.tech}</p>
                <p className="text-white-50">{p.desc}</p>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn project-btn btn-outline-info mt-2">
                  {p.cta || 'View Project'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
