import profilePic from '../assets/devimg3.png';
     
export default function About() {
      return (
            <section id="AboutMe" className="section "      data-aos="fade-up">
                  <div className="container">
                       
                        {/* Photo + Text Layout */}
                        <div className="row align-items-center" >
                              <div className="col-md-4 text-center mb-4 mb-md-0" >
                                    <img
                                                src={profilePic}
                                                alt="Developer"
                                                className="profile-img img-fluid glow-aqua"
                                                style={{ border: '2px solid #0BC1C4' }}
                                                width="300"
                                                height="300"
                                                />
                              </div>
                             
     
                              <div className="col-md-8">
                                    <h2>About <span style={{color:'#0BC1C4'}}>Me</span></h2>
                                    <br/>
                                    <h4>AI Engineer | GenAI &amp; RAG Developer | Python Full Stack</h4>
                                    <br/>
                                    <p>
                                          I'm Hitesh Kumar, an AI Engineer at Sonata Software building production RAG pipelines with FAISS, BM25 hybrid search, CrossEncoder re-ranking, LangChain and AWS Bedrock. I design agentic AI workflows with LangGraph (ReAct), function calling and streaming LLM responses, and I build the FastAPI backends and React frontends around them. AWS Certified AI Practitioner.
                                    </p>
                                    <p>
                                          At Sonata I architected a production RAG pipeline from scratch, designed and optimized 20+ FastAPI endpoints (about 25% faster responses with async patterns and query optimization), and built role-based escalation with AI-generated summaries, JWT auth and rate limiting.
                                    </p>
                              </div>
                        </div>
                  </div>
            </section>
      );
}