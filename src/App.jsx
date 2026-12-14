import { useMemo, useState } from 'react';

const jobs = [
  { id: 1, company: 'Layers', mark: 'L', tone: 'lavender', title: 'Senior Product Designer', team: 'Design', location: 'Remote · US', type: 'Full-time', salary: '$120k – $155k', posted: '2 days ago', tags: ['Figma', 'Product strategy', 'Design systems'], featured: true, description: 'Shape intuitive experiences for millions of people. You will partner closely with product and engineering to take ideas from the first sketch to a thoughtful, polished release.' },
  { id: 2, company: 'Loom', mark: '◉', tone: 'coral', title: 'Product Marketing Manager', team: 'Marketing', location: 'New York, NY', type: 'Full-time', salary: '$105k – $135k', posted: '1 day ago', tags: ['Go-to-market', 'SaaS', 'Storytelling'], featured: false, description: 'Tell the stories behind products people love. Build clear positioning and campaigns that connect teams with the tools that help them do their best work.' },
  { id: 3, company: 'Notion', mark: 'N', tone: 'ink', title: 'Frontend Engineer', team: 'Engineering', location: 'Remote · US', type: 'Full-time', salary: '$140k – $190k', posted: '3 days ago', tags: ['React', 'TypeScript', 'Accessibility'], featured: true, description: 'Help make a flexible workspace feel simple. You will build fast, accessible interfaces and work across the stack with a curious, collaborative team.' },
  { id: 4, company: 'Linear', mark: '↗', tone: 'purple', title: 'Customer Success Lead', team: 'Customer success', location: 'San Francisco, CA', type: 'Full-time', salary: '$100k – $130k', posted: '4 days ago', tags: ['B2B', 'Customer experience', 'SaaS'], featured: false, description: 'Help ambitious teams get more from their tools. Build trusted partnerships and turn customer insight into better experiences for everyone.' },
  { id: 5, company: 'Webflow', mark: 'W', tone: 'blue', title: 'Brand Designer', team: 'Design', location: 'Remote · US', type: 'Contract', salary: '$80 – $110 / hr', posted: '5 days ago', tags: ['Brand', 'Illustration', 'Web'], featured: false, description: 'Create a distinctive visual world for a platform that gives everyone the power to build for the web. Bring ideas to life across digital and campaign touchpoints.' },
  { id: 6, company: 'Stripe', mark: 'S', tone: 'navy', title: 'People Operations Partner', team: 'People', location: 'Austin, TX', type: 'Full-time', salary: '$95k – $125k', posted: '1 week ago', tags: ['People ops', 'Culture', 'Operations'], featured: false, description: 'Make the employee experience remarkable. Partner with leaders to build thoughtful, human systems that help our teams do their best work.' },
  { id: 7, company: 'Miro', mark: 'M', tone: 'blue', title: 'Associate Product Manager', team: 'Product', location: 'Remote · US', type: 'Full-time', salary: '$110k – $145k', posted: '1 week ago', tags: ['Roadmaps', 'Research', 'Collaboration'], featured: false, description: 'Bring teams together around the work that matters. Turn customer insight into a clear product direction and help deliver simple, useful experiences.' },
];

const categories = [
  { name: 'Design', icon: '✳', count: 248 }, { name: 'Engineering', icon: '⌘', count: 386 },
  { name: 'Marketing', icon: '◌', count: 152 }, { name: 'Product', icon: '◈', count: 96 },
  { name: 'Customer success', icon: '♡', count: 83 }, { name: 'People', icon: '♧', count: 47 },
];

function App() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('All jobs');
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('careerly-saved') || '[]'));
  const [activeJob, setActiveJob] = useState(null);
  const [applying, setApplying] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  const visibleJobs = useMemo(() => jobs.filter((job) => {
    const matchesCategory = category === 'All jobs' || category === 'Saved jobs' || job.team.toLowerCase() === category.toLowerCase();
    const matchesSaved = category !== 'Saved jobs' || saved.includes(job.id);
    const searchText = `${job.title} ${job.company} ${job.team} ${job.location} ${job.tags.join(' ')}`.toLowerCase();
    const matchesLocation = !location.trim() || job.location.toLowerCase().includes(location.trim().toLowerCase()) || (location.toLowerCase().includes('remote') && job.location.toLowerCase().includes('remote'));
    return matchesCategory && matchesSaved && matchesLocation && searchText.includes(query.trim().toLowerCase());
  }), [category, query, saved]);

  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
    setSaved(next);
    localStorage.setItem('careerly-saved', JSON.stringify(next));
    setToast(next.includes(id) ? 'Job saved to your list' : 'Job removed from saved');
    window.setTimeout(() => setToast(''), 2200);
  }

  function openJob(job) { setActiveJob(job); setApplying(false); setSubmitted(false); }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner container-fluid px-4 px-xl-5">
          <a href="#top" className="brand" onClick={() => { setCategory('All jobs'); setActiveJob(null); }}><span className="brand-mark"><i></i><i></i><i></i><i></i></span>careerly<span className="brand-period">.</span></a>
          <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation"><i className="bi bi-list"></i></button>
          <nav className={`top-links ${mobileMenu ? 'show' : ''}`}>
            <a className="top-link active" href="#jobs">Find jobs</a><a className="top-link" href="#companies">Companies</a><a className="top-link" href="#career-tips">Career tips</a>
            <span className="nav-divider"></span><button className="icon-button nav-bell" aria-label="Notifications"><i className="bi bi-bell"></i><span></span></button>
            <button className="avatar-button" aria-label="Open your profile" onClick={() => setToast('Welcome back, Alex!')}>AJ</button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="welcome-band">
          <div className="container-fluid px-4 px-xl-5 welcome-inner">
            <div><div className="eyebrow"><span className="sparkle">✳</span> YOUR NEXT CHAPTER STARTS HERE</div><h1>Find work that <span>feels right.</span></h1><p className="welcome-copy">Good people. Good work. A little less scrolling.</p></div>
            <div className="welcome-art" aria-hidden="true"><span className="art-sun"></span><span className="art-ring ring-one"></span><span className="art-ring ring-two"></span><span className="art-star">✳</span><span className="art-dot"></span><span className="art-caption">A better kind<br/>of Monday.</span></div>
          </div>
        </section>

        <section className="search-wrap container-fluid px-4 px-xl-5" aria-label="Search for a job">
          <div className="search-panel">
            <div className="search-field"><i className="bi bi-search"></i><div><label htmlFor="job-search">What are you looking for?</label><input id="job-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Job title, skill or company" /></div></div>
            <div className="search-location"><i className="bi bi-geo-alt"></i><div><label htmlFor="location-search">Where?</label><input id="location-search" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City, state or remote" /></div><i className="bi bi-chevron-down location-chevron"></i></div>
            <button className="btn btn-search" onClick={() => document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })}>Search jobs <i className="bi bi-arrow-up-right"></i></button>
          </div>
          <div className="trending"><span>Trending:</span><button onClick={() => setQuery('product designer')}>Product designer</button><b>·</b><button onClick={() => setQuery('remote')}>Remote</button><b>·</b><button onClick={() => setQuery('startup')}>Startups</button></div>
        </section>

        <section className="main-content container-fluid px-4 px-xl-5" id="jobs">
          <aside className="sidebar">
            <div className="side-section"><div className="side-heading">YOUR SPACE</div><button className={`side-link ${category === 'All jobs' ? 'selected' : ''}`} onClick={() => setCategory('All jobs')}><i className="bi bi-grid-1x2"></i> All jobs <span className="side-count">1,284</span></button><button className={`side-link ${category === 'Saved jobs' ? 'selected' : ''}`} onClick={() => setCategory('Saved jobs')}><i className="bi bi-bookmark"></i> Saved jobs <span className="side-count">{saved.length}</span></button></div>
            <div className="side-section categories"><div className="side-heading">EXPLORE BY ROLE</div>{categories.map((item) => <button className={`side-link ${category === item.name ? 'selected' : ''}`} key={item.name} onClick={() => setCategory(item.name)}><span className="category-glyph">{item.icon}</span>{item.name}<span className="side-count">{item.count}</span></button>)}</div>
            <div className="profile-prompt"><div className="prompt-icon"><i className="bi bi-stars"></i></div><strong>Make your next move count</strong><p>Complete your profile to get noticed by great teams.</p><button onClick={() => setToast('Profile setup is ready for you!')}>Complete profile <i className="bi bi-arrow-right"></i></button><div className="prompt-progress"><span></span></div><small>Profile strength <b>40%</b></small></div>
          </aside>

          <div className="jobs-column">
            <div className="section-title-row"><div><div className="section-kicker">A GOOD PLACE TO BEGIN</div><h2>{category === 'Saved jobs' ? 'Your saved jobs' : category === 'All jobs' ? 'Handpicked for you' : `${category} jobs`} <span className="result-count">{visibleJobs.length}</span></h2><p>Thoughtful opportunities from teams we think you’ll love.</p></div><button className="filter-button" onClick={() => setToast('Showing the newest opportunities first')}><i className="bi bi-sliders"></i> <span>Most relevant</span><i className="bi bi-chevron-down"></i></button></div>
            <div className="jobs-list">
              {visibleJobs.length ? visibleJobs.map((job) => <article className="job-card" key={job.id}>
                <button className={`save-button ${saved.includes(job.id) ? 'is-saved' : ''}`} aria-label={saved.includes(job.id) ? 'Unsave job' : 'Save job'} onClick={() => toggleSaved(job.id)}><i className={`bi ${saved.includes(job.id) ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i></button>
                <div className={`company-mark ${job.tone}`}>{job.mark}</div><div className="job-details"><div className="company-line">{job.company}<span className="verified"><i className="bi bi-patch-check-fill"></i> Verified</span>{job.featured && <span className="featured-tag">FEATURED</span>}</div><button className="job-title" onClick={() => openJob(job)}>{job.title}</button><div className="job-meta"><span><i className="bi bi-geo-alt"></i>{job.location}</span><span><i className="bi bi-clock"></i>{job.type}</span><span><i className="bi bi-cash-stack"></i>{job.salary}</span></div><div className="job-tags">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="job-trailing"><span className="posted">{job.posted}</span><button className="view-job" onClick={() => openJob(job)} aria-label={`View ${job.title}`}><i className="bi bi-arrow-up-right"></i></button></div>
              </article>) : <div className="empty-state"><span>⌕</span><h3>No jobs found just yet</h3><p>Try a different search or explore another role.</p><button className="btn btn-outline-primary" onClick={() => { setQuery(''); setLocation(''); setCategory('All jobs'); }}>Clear filters</button></div>}
            </div>
            {visibleJobs.length > 0 && <button className="load-more" onClick={() => setToast('You’re all caught up — check back soon for new roles!')}>You’re all caught up <span>✳</span></button>}
          </div>
          <aside className="right-column">
            <div className="weekly-card"><div className="weekly-top"><span className="weekly-badge">THIS WEEK</span><i className="bi bi-arrow-up-right"></i></div><div className="weekly-number">1,284</div><div className="weekly-label">new opportunities</div><p>Good things are happening. Find the one that feels like you.</p><div className="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="weekly-foot"><span>+18% this week</span><span>KEEP GOING ↗</span></div></div>
            <div className="tip-card" id="career-tips"><div className="tip-label"><i className="bi bi-lightbulb"></i> A LITTLE CAREER NOTE</div><h3>Your next role should fit your life, too.</h3><p>Look beyond the job title. The best fit is where your strengths and your everyday can meet.</p><button onClick={() => setToast('More thoughtful career notes coming soon')}>Read our guide <i className="bi bi-arrow-up-right"></i></button><div className="tip-decoration">✳</div></div>
            <div className="trusted-note"><div className="trusted-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>A community that gets it</strong><small>Join 24,000+ people finding their fit</small></div></div>
          </aside>
        </section>
      </main>

      <footer className="site-footer container-fluid px-4 px-xl-5"><a className="brand footer-brand" href="#top"><span className="brand-mark"><i></i><i></i><i></i><i></i></span>careerly<span className="brand-period">.</span></a><span>Find your people. Find your place.</span><div className="footer-links"><a href="#companies">About</a><a href="#jobs">For companies</a><a href="#career-tips">Help</a></div><small>© 2025 Careerly</small></footer>

      {activeJob && <div className="modal-backdrop-custom" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setActiveJob(null); }}><section className="job-modal" role="dialog" aria-modal="true" aria-label={applying ? 'Apply for job' : activeJob.title}>
        <button className="modal-close" onClick={() => setActiveJob(null)} aria-label="Close"><i className="bi bi-x-lg"></i></button>
        {submitted ? <div className="success-state"><div className="success-icon"><i className="bi bi-check-lg"></i></div><div className="section-kicker">APPLICATION SENT</div><h2>You’re one step closer.</h2><p>Your application for <b>{activeJob.title}</b> at {activeJob.company} is ready for their team. Good luck — we’re rooting for you.</p><button className="btn btn-search" onClick={() => setActiveJob(null)}>Back to finding your fit</button></div> : applying ? <><div className="modal-heading"><div className="section-kicker">MAKE YOUR MOVE</div><h2>Apply to {activeJob.company}</h2><p>{activeJob.title} · {activeJob.location}</p></div><form className="application-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><div className="form-row"><label>Your name<input required className="form-control" placeholder="e.g. Alex Johnson" /></label><label>Email address<input required type="email" className="form-control" placeholder="alex@email.com" /></label></div><label>LinkedIn or portfolio <input type="url" className="form-control" placeholder="https://" /></label><label>Why does this role feel right for you?<textarea required className="form-control" rows="4" placeholder="A few words about what you'd bring to the team..."></textarea></label><label className="upload-box"><i className="bi bi-paperclip"></i><span><b>Attach your resume</b><small>PDF, DOC up to 10MB</small></span><input type="file" accept=".pdf,.doc,.docx" /></label><button className="btn btn-search submit-application" type="submit">Send my application <i className="bi bi-arrow-up-right"></i></button><div className="privacy-note"><i className="bi bi-lock"></i> Your details are only shared with this hiring team.</div></form></> : <><div className="modal-job-top"><div className={`company-mark large ${activeJob.tone}`}>{activeJob.mark}</div><div><div className="company-line">{activeJob.company}<span className="verified"><i className="bi bi-patch-check-fill"></i> Verified</span></div><span className="modal-posted">Posted {activeJob.posted}</span></div><button className={`save-button modal-save ${saved.includes(activeJob.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(activeJob.id)} aria-label="Save job"><i className={`bi ${saved.includes(activeJob.id) ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i></button></div><h2 className="modal-job-title">{activeJob.title}</h2><div className="job-meta modal-meta"><span><i className="bi bi-geo-alt"></i>{activeJob.location}</span><span><i className="bi bi-clock"></i>{activeJob.type}</span><span><i className="bi bi-cash-stack"></i>{activeJob.salary}</span></div><div className="job-tags modal-tags">{activeJob.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="modal-divider"></div><h3 className="modal-section-title">A little about the role</h3><p className="modal-description">{activeJob.description}</p><h3 className="modal-section-title">What you’ll bring</h3><ul className="role-points"><li>A thoughtful approach and a bias toward making things better.</li><li>Comfort working with a collaborative, cross-functional team.</li><li>Curiosity, clear communication, and care for the details.</li></ul><div className="modal-actions"><button className="btn btn-search" onClick={() => setApplying(true)}>Apply for this role <i className="bi bi-arrow-up-right"></i></button><span>Usually hear back within a week</span></div></>}
      </section></div>}
      {toast && <div className="toast-message"><i className="bi bi-check-circle-fill"></i>{toast}</div>}
    </div>
  );
}

export default App;
