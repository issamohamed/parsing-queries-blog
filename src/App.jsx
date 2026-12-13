import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Facebook, Github, Instagram, Linkedin, Mail, MapPin, Music, Twitter, X } from 'lucide-react';
import essays from './loadArticles';
import './styles.css';

const Substack = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 4h16M4 8.5h16M4 13v8l8-4.5 8 4.5v-8z" />
  </svg>
);

const LINKEDIN = 'https://www.linkedin.com/in/issa-mohamed-a2b4a4245/';
const GOOGLE_GROUP = 'https://groups.google.com/g/parsing_queries';
const SUBSTACK = 'https://substack.com/@issamohamed';

const socials = [
  ['GitHub', 'https://github.com/issamohamed', Github],
  ['LinkedIn', LINKEDIN, Linkedin],
  ['X', 'https://twitter.com/issamohamed23', Twitter],
  ['Instagram', 'https://www.instagram.com/issa101issa/', Instagram],
  ['Spotify', 'https://open.spotify.com/user/uchiaclan', Music],
  ['Facebook', 'https://www.facebook.com/profile.php?id=100038231138445', Facebook],
  ['Substack', SUBSTACK, Substack],
  ['Email list', GOOGLE_GROUP, Mail],
];

const external = { target: '_blank', rel: 'noopener noreferrer' };
const link = (essay) => `#/${essay.slug}`;

// localStorage can be unavailable (private browsing, blocked storage).
const remember = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
};
const recall = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
};

function Socials() {
  return (
    <div className="links">
      {socials.map(([name, href, Icon]) => (
        <a key={name} href={href} aria-label={name} title={name} {...external}>
          <Icon />
        </a>
      ))}
    </div>
  );
}

function ModeButton({ light, onFlip }) {
  return (
    <button type="button" className="mode" onClick={onFlip}>
      {light ? '☾ Navy' : '☀ Light'}
    </button>
  );
}

function Card({ essay }) {
  return (
    <a className="s glass" href={link(essay)}>
      <span className="kick">No. {essay.number}</span>
      <h3>{essay.heading}</h3>
      <p className="dek">{essay.subtitle}</p>
      <p className="meta">{essay.date} · {essay.minutes} min</p>
    </a>
  );
}

const PEEK = 'Each bar is an essay, oldest to newest. Taller means a longer read. Hover to peek.';

function Home({ light, onFlip, queryIndex, onNextQuery }) {
  const [peek, setPeek] = useState(PEEK);
  const [lead, ...rest] = essays;
  const years = [...new Set(rest.map((essay) => essay.year))];
  const queries = essays.filter((essay) => essay.query);
  const asked = queries[queryIndex % queries.length];

  const now = new Date();
  const hour = now.getHours();
  const today = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const surprise = () => {
    window.location.hash = link(essays[Math.floor(Math.random() * essays.length)]);
  };

  return (
    <div className="wrap">
      <div className="util">
        <span>{today} · No. {essays.length}</span>
        <span>
          Good {hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'}, reader &nbsp;·&nbsp;{' '}
          <button type="button" onClick={surprise}>Surprise me</button> &nbsp;·&nbsp;{' '}
          <ModeButton light={light} onFlip={onFlip} />
        </span>
      </div>

      <header>
        <h1>Parsing Queries</h1>
        <p className="by">with Issa Mohamed</p>
      </header>

      {asked && (
        <section className="query glass">
          <span className="kick">Open query</span>
          <p key={asked.slug} className="disp in">{asked.query}</p>
          <a className="btn fill" href={link(asked)}>Read my take →</a>
          <button type="button" className="btn" onClick={onNextQuery}>Ask me another ↻</button>
        </section>
      )}

      <div className="front in">
        <a className="lead glass" href={link(lead)}>
          <span className="kick">Latest · No. {lead.number}</span>
          <h2>{lead.heading}</h2>
          <p className="dek">{lead.subtitle}</p>
          <p className="meta">{lead.date} · {lead.minutes} min read</p>
          <p className="ex">{lead.paragraphs[0]}</p>
        </a>

        <aside className="me glass">
          <span className="kick">Who’s asking</span>
          <img src="/images/blog_profile_pic.webp" alt="Picture of the Author: Issa Mohamed" width="4000" height="2407" />
          <p className="meta cap">
            <MapPin />
            Photo taken in Busan, Korea.
          </p>
          <p>Hey, I’m Issa! I write about software, taste, and the small decisions that compound.</p>
          <Socials />
        </aside>
      </div>

      {years.map((year) => (
        <React.Fragment key={year}>
          <h2 className="year">{year}</h2>
          <div className="grid">
            {rest.filter((essay) => essay.year === year).map((essay) => <Card key={essay.slug} essay={essay} />)}
          </div>
        </React.Fragment>
      ))}

      <section className="run glass">
        <span className="kick">The run so far · {essays.length} essays</span>
        <div className="dots">
          {[...essays].reverse().map((essay) => {
            const show = () => setPeek(`No. ${essay.number}: ${essay.heading} (${essay.date})`);
            return (
              <a
                key={essay.slug}
                href={link(essay)}
                aria-label={essay.heading}
                style={{ height: Math.min(96, 30 + essay.minutes * 12) }}
                onMouseEnter={show}
                onFocus={show}
              />
            );
          })}
        </div>
        <p id="peek">{peek}</p>
      </section>

      <footer>Parsing Queries · Issa Mohamed</footer>
    </div>
  );
}

function ProgressBar() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setWidth(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div id="bar" style={{ width: `${width}%` }} />;
}

function Essay({ essay, light, onFlip }) {
  const index = essays.indexOf(essay);
  const older = essays[index + 1];
  const newer = essays[index - 1];
  // The essay's question is highlighted halfway through.
  const middle = Math.ceil(essay.paragraphs.length / 2);
  const paragraphs = (from, to) => essay.paragraphs.slice(from, to).map((text, i) => <p key={i}>{text}</p>);

  return (
    <>
      <ProgressBar />
      <nav className="pill glass">
        <a href="#/">Parsing Queries</a>
        <span>
          <a href="#/">← All essays</a> &nbsp;·&nbsp; <ModeButton light={light} onFlip={onFlip} />
        </span>
      </nav>

      <div className="top">
        <span className="kick">No. {essay.number}</span>
        <h2 className="in">{essay.heading}</h2>
        <p className="dek">{essay.subtitle}</p>
        <p className="meta">By Issa Mohamed · {essay.date} · {essay.minutes} min read</p>
      </div>

      <article className="glass">
        <div className="body">{paragraphs(0, middle)}</div>
        {essay.query && <blockquote>{essay.query}</blockquote>}
        <div className="body">{paragraphs(middle)}</div>
      </article>

      <div className="under">
        <div className="pn">
          {older ? <Card essay={older} /> : <span />}
          {newer && <Card essay={newer} />}
        </div>
        <p>
          Disagree? <a href={LINKEDIN} {...external}><u>Tell me why</u></a>.
        </p>
        <Socials />
      </div>
    </>
  );
}

function SubscribePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (recall('hasSeenSubscribePopup')) return undefined;
    const timer = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    remember('hasSeenSubscribePopup', 'true');
  };

  return (
    <div className="overlay">
      <div className="popup glass" role="dialog" aria-labelledby="popup-title">
        <button type="button" className="close" onClick={close} aria-label="Close">
          <X size={24} />
        </button>
        <h3 id="popup-title">Stay Updated</h3>
        <p>Subscribe to receive timely updates whenever I publish new content.</p>
        <a className="btn fill" href={GOOGLE_GROUP} {...external}>Join Google Group</a>
        <a className="btn" href={SUBSTACK} {...external}>Join my Substack</a>
      </div>
    </div>
  );
}

export default function BlogPage() {
  const [hash, setHash] = useState(window.location.hash);
  // Light is the default; navy only when a reader has chosen it.
  const [light, setLight] = useState(() => recall('pq-mode') !== 'navy');
  const [queryIndex, setQueryIndex] = useState(0);

  const essay = essays.find((item) => link(item) === hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    // The highlight on the glass panels follows the pointer.
    const onPointerMove = (event) => {
      const panel = event.target.closest?.('.glass');
      if (!panel) return;
      const box = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', `${event.clientX - box.left}px`);
      panel.style.setProperty('--my', `${event.clientY - box.top}px`);
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.title = essay ? `${essay.heading} - Parsing Queries` : 'Parsing Queries - Issa Mohamed';
  }, [essay]);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('light', light);
  }, [light]);

  const flip = () => {
    remember('pq-mode', light ? 'navy' : 'light');
    setLight(!light);
  };

  return (
    <>
      {essay ? (
        <Essay key={essay.slug} essay={essay} light={light} onFlip={flip} />
      ) : (
        <Home light={light} onFlip={flip} queryIndex={queryIndex} onNextQuery={() => setQueryIndex(queryIndex + 1)} />
      )}
      <SubscribePopup />
    </>
  );
}
