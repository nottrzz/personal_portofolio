export const Experience = () => {
  const work = [
    { year: '2022\nPresent', role: 'Senior UI/UX Designer', company: 'Freelance / Remote', desc: 'Leading design for 20+ digital products across Southeast Asia markets' },
    { year: '2020\n2022', role: 'Product Designer', company: 'Tech Startup · Remote', desc: 'Designed core product features used by 100k+ active users' },
    { year: '2018\n2020', role: 'Visual Designer', company: 'Creative Studio · Surabaya', desc: 'Brand identity and print design for regional and national clients' },
  ];
  const edu = [
    { year: '2023', role: 'Google UX Design Professional', company: 'Google · Coursera', desc: 'Professional certification in UX research and design' },
    { year: '2014\n2018', role: 'S1 Desain Komunikasi Visual', company: 'Universitas Surabaya', desc: 'Major in visual communication and digital media design' },
    { year: '2022', role: 'Frontend Web Development', company: 'Udemy · Online', desc: 'React, Next.js, and modern frontend engineering practices' },
  ];
  return (
    <section className="exp" id="experience">
      <div className="sec-label rv">Background</div>
      <h2 className="sec-title rv d1">Experience &amp;<br /><span>education</span></h2>
      <div className="exp-cols">
        <div>
          <div className="exp-col-head">Work Experience</div>
          {work.map((item, i) => (
            <div key={i} className={`exp-item rv d${i + 1}`}>
              <div className="exp-yr" style={{ whiteSpace: 'pre-line' }}>{item.year}</div>
              <div><div className="exp-role">{item.role}</div><div className="exp-company">{item.company}</div><div className="exp-desc">{item.desc}</div></div>
            </div>
          ))}
        </div>
        <div>
          <div className="exp-col-head">Education &amp; Certifications</div>
          {edu.map((item, i) => (
            <div key={i} className={`exp-item rv d${i + 1}`}>
              <div className="exp-yr" style={{ whiteSpace: 'pre-line' }}>{item.year}</div>
              <div><div className="exp-role">{item.role}</div><div className="exp-company">{item.company}</div><div className="exp-desc">{item.desc}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};