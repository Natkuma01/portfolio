/* eslint-disable react/prop-types, react-refresh/only-export-components */
import natalie from "../../assets/natalie.jpg";
import { EMAIL, GITHUB, LINKEDIN, RESUME, SCHEDULE } from "../data/links";
import { earlyProjects, laterProjects, smallProjects } from "../data/projects";
import { MapDrawing, PostageStamp } from "./Drawings";

const Link = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const InsideCover = () => (
  <div className="name-plate">
    This notebook belongs to
    <b>Natalie Chan</b>
    New York
  </div>
);

const Hello = () => (
  <>
    <div className="photo portrait tilt-left">
      <img src={natalie} alt="Natalie smiling, wearing round glasses" />
    </div>
    <h1>Hi, I’m Natalie</h1>
    <p>I build software, cook for friends and climb rocks in New York.</p>
    <div className="links gap">
      <a href={RESUME} download>
        Resume
      </a>
      <Link href={GITHUB}>GitHub</Link>
      <Link href={LINKEDIN}>LinkedIn</Link>
    </div>
  </>
);

const ContentsList = ({ title, entries, goTo }) => (
  <>
    <h3>{title}</h3>
    <ul className="contents">
      {entries.map((entry) => (
        <li key={entry.number}>
          <button type="button" onClick={() => goTo(entry.number)}>
            <span>{entry.title}</span>
            <i />
            <span>{entry.number}</span>
          </button>
        </li>
      ))}
    </ul>
  </>
);

const Project = ({ project, tilt }) => (
  <>
    <h2>{project.title}</h2>
    <div className={`photo ${tilt}`}>
      {project.image ? (
        <img src={project.image} alt={`Screenshot of ${project.title}`} />
      ) : (
        <MapDrawing />
      )}
    </div>
    <p>{project.text}</p>
    <p className="soft">{project.tools}</p>
    {project.inProgress && (
      <p>
        <span className="ink-stamp">In progress</span>
      </p>
    )}
    {project.links.length > 0 && (
      <div className="links">
        {project.links.map((link) => (
          <Link key={link.url} href={link.url}>
            {link.label}
          </Link>
        ))}
      </div>
    )}
  </>
);

const SmallProjects = () => (
  <>
    <h2>Small React projects</h2>
    <p>Little things I made while learning.</p>
    <ul className="gap">
      {smallProjects.map((project) => (
        <li key={project.url} className="links">
          <Link href={project.url}>{project.title}</Link>
          <span className="soft">{project.text}</span>
        </li>
      ))}
    </ul>
  </>
);

const Work = () => (
  <>
    <h2>Where I’ve worked</h2>
    <h3>American College of Radiology</h3>
    <p className="soft">Software engineering intern, 2026</p>
    <p>Brought an old developer portal back to life.</p>
    <h3 className="gap">CodePath</h3>
    <p className="soft">Teaching assistant, 2025 to 2026</p>
    <p>Helped students with Python and algorithms.</p>
    <h3 className="gap">Remora</h3>
    <p className="soft">Frontend intern (volunteer), 2025</p>
    <p>Built a grading page for teachers in React.</p>
  </>
);

const Studies = () => (
  <>
    <h2>What I’ve studied</h2>
    <h3>Georgia Tech</h3>
    <p>M.S. Computer Science, machine learning</p>
    <p className="soft">Online, starting January 2027</p>
    <h3 className="gap">Southern New Hampshire University</h3>
    <p>B.S. Computer Science</p>
    <p className="soft">2026, summa cum laude</p>
    <h3 className="gap">Certificates</h3>
    <p>AWS Cloud Practitioner, 2026</p>
    <p>Hack Reactor, 2023</p>
  </>
);

const AboutMe = () => (
  <>
    <h2>A little about me</h2>
    <p>
      Before software, I looked after guests at Jean-Georges, Nobu and Zuma. I
      learned to notice what people need, sometimes before they ask.
    </p>
    <p className="gap">
      These days I cook for friends, go climbing and read about history.
    </p>
    <h3 className="gap">Tools I use</h3>
    <p>
      Python, JavaScript, Java, SQL, React, Angular, Django, .NET, AWS, Docker
    </p>
  </>
);

const SayHello = () => (
  <>
    <h2>Say hello</h2>
    <p>I’d love to hear from you, about work or about a good recipe.</p>
    <div className="links gap">
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </div>
    <div className="links">
      <Link href={SCHEDULE}>Schedule a chat</Link>
    </div>
    <div className="links">
      <Link href={LINKEDIN}>LinkedIn</Link>
    </div>
    <PostageStamp />
  </>
);

const projectPage = (project, index) => ({
  title: project.title,
  render: () => (
    <Project
      project={project}
      tilt={index % 2 ? "tilt-right" : "tilt-left"}
    />
  ),
});

const sections = {
  early: [
    ...earlyProjects.map(projectPage),
    { title: "Small React projects", render: () => <SmallProjects /> },
  ],
  later: laterProjects.map(projectPage),
  experience: [
    { title: "Where I’ve worked", render: () => <Work /> },
    { title: "What I’ve studied", render: () => <Studies /> },
  ],
  me: [
    { title: "A little about me", render: () => <AboutMe /> },
    { title: "Say hello", render: () => <SayHello /> },
  ],
};

export const CONTENTS_PAGE = 2;

// Pages 0 to 3 are the inside cover, the greeting and the two contents pages.
let nextNumber = 4;
for (const entry of Object.values(sections).flat()) {
  entry.number = nextNumber++;
}

const ContentsProjects = ({ goTo }) => (
  <>
    <h2>Contents</h2>
    <ContentsList title="Early projects" entries={sections.early} goTo={goTo} />
    <div className="gap" />
    <ContentsList title="Later projects" entries={sections.later} goTo={goTo} />
  </>
);

const ContentsMe = ({ goTo }) => (
  <>
    <div className="heading-space" />
    <ContentsList
      title="Experience"
      entries={sections.experience}
      goTo={goTo}
    />
    <div className="gap" />
    <ContentsList title="Me" entries={sections.me} goTo={goTo} />
    <div className="cup-ring" />
  </>
);

// A page's position in this list is its page number.
export const pages = [
  () => <InsideCover />,
  () => <Hello />,
  (goTo) => <ContentsProjects goTo={goTo} />,
  (goTo) => <ContentsMe goTo={goTo} />,
  ...Object.values(sections)
    .flat()
    .map((entry) => entry.render),
];

export const pageOf = (section) => sections[section][0].number;
