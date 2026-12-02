"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { durations, levels, phases, tracks } from "./tracks";

type Project = { checked: number[]; link: string };
type State = {
  track: string;
  experience: string;
  ratings: Record<string, number[]>;
  projects: Record<string, Project>;
  weeks: (typeof durations)[number];
  plans: Record<string, number[]>;
  name: string;
  theme: "light" | "dark";
};

const key = "skillsaathi.workspace.v1";
const initial: State = {
  track: "java", experience: "beginner", ratings: {}, projects: {}, weeks: 4,
  plans: {}, name: "", theme: "light",
};
const fallbackProject: Project = { checked: [], link: "" };
const sections = [
  ["discover", "Discover"], ["skills", "Skills"], ["projects", "Projects"],
  ["roadmap", "Roadmap"], ["portfolio", "Portfolio"],
];
const eventName = "skillsaathi:update";
let memory: string | null = null;

function subscribe(onChange: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === key || event.key === null) {
      memory = null;
      onChange();
    }
  }
  window.addEventListener("storage", sync);
  window.addEventListener(eventName, onChange);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(eventName, onChange);
  };
}

function snapshot() {
  try {
    return memory ?? localStorage.getItem(key);
  } catch {
    return memory;
  }
}

function read(raw: string | null): State {
  try {
    return { ...initial, ...JSON.parse(raw ?? "{}") };
  } catch {
    return initial;
  }
}

function save(update: (previous: State) => State) {
  const value = JSON.stringify(update(read(snapshot())));
  try {
    localStorage.setItem(key, value);
    memory = null;
  } catch {
    memory = value;
  }
  window.dispatchEvent(new Event(eventName));
}

function toggle(list: number[], index: number) {
  return list.includes(index) ? list.filter((item) => item !== index) : [...list, index];
}

function safeLink(link: string) {
  try {
    const url = new URL(link.trim());
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

export default function Workspace() {
  const state = read(useSyncExternalStore(subscribe, snapshot, () => null));
  const [interest, setInterest] = useState("");
  const [experience, setExperience] = useState("");
  const [notice, setNotice] = useState("");
  const track = tracks.find(({ id }) => id === state.track) ?? tracks[0];
  const ratings = state.ratings[track.id] ?? track.skills.map(() => state.experience === "practicing" ? 1 : 0);
  const score = Math.round(ratings.reduce((total, rating) => total + rating, 0) * 100 / (track.skills.length * 2));
  const priorities = track.skills.map((skill, index) => ({ skill, rating: ratings[index] }))
    .sort((first, second) => first.rating - second.rating);
  const planKey = track.id + ":" + state.weeks;
  const completed = state.plans[planKey] ?? [];
  const savedProjects = tracks.flatMap((item) => item.projects.flatMap((project, index) => {
    const id = item.id + ":" + index;
    return state.projects[id] ? [{ ...project, id, track: item.title, progress: state.projects[id] }] : [];
  }));
  const portfolio = savedProjects.filter((project) => project.progress.checked.length === project.milestones.length);
  const portfolioSkills = track.skills.filter((_, index) => ratings[index] === 2);

  function discover(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = interest || track.id;
    const level = experience || state.experience;
    save((previous) => ({ ...previous, track: selected, experience: level }));
    const title = tracks.find(({ id }) => id === selected)?.title;
    setNotice(`${title} selected. Assess your skills below to identify your learning priorities.`);
  }

  function updateProject(id: string, change: (project: Project) => Project) {
    save((previous) => ({
      ...previous,
      projects: { ...previous.projects, [id]: change(previous.projects[id] ?? fallbackProject) },
    }));
  }

  function exportPortfolio() {
    const lines = [
      "# " + (state.name.trim() || "My portfolio"),
      "", "Career track: " + track.title, "", "## Skills I can apply", "",
      ...(portfolioSkills.length ? portfolioSkills.map((skill) => "- " + skill) : ["No skills marked yet."]),
      "", "## Completed projects", "",
      ...(portfolio.length ? portfolio.flatMap((project) => [
        "### " + project.title, "", project.brief, "",
        ...project.milestones.map((milestone) => "- " + milestone),
        ...(safeLink(project.progress.link) ? ["", "Project link: " + safeLink(project.progress.link)] : []),
        "",
      ]) : ["No completed projects yet."]),
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "skillsaathi-portfolio.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="site" data-theme={state.theme}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#main"><span className="brand-icon" aria-hidden="true">↗</span>SkillSaathi<span className="brand-ai">AI</span></a>
          <nav aria-label="Main navigation">{sections.map(([id, label]) => <a href={"#" + id} key={id}>{label}</a>)}</nav>
          <button className="theme-button" aria-label="Dark mode" aria-pressed={state.theme === "dark"} onClick={() => save((previous) => ({ ...previous, theme: previous.theme === "dark" ? "light" : "dark" }))}>{state.theme === "dark" ? "☀" : "☾"}</button>
        </div>
      </header>
      <main className="container" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <h1 id="hero-title">Build skills.<br /> <em>Show your work.</em></h1>
            <p>Choose a tech career track, see what to learn next, and turn hands-on projects into a portfolio.</p>
            <a className="button primary" href="#discover">Find my career track <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-preview">
            <span className="eyebrow">Your learning workspace</span>
            <div className="preview-title"><span className="track-icon" aria-hidden="true">{track.icon}</span><strong>{track.title}</strong></div>
            <div className="metric"><label htmlFor="hero-score">Skill readiness</label><strong>{score}%</strong></div>
            <progress id="hero-score" value={score} max={100} />
            <div className="metrics">
              <div><strong>{state.weeks} weeks</strong><span>Roadmap</span></div>
              <div><strong>{savedProjects.length}</strong><span>Saved projects</span></div>
            </div>
          </div>
        </section>

        <section className="section" id="discover">
          <h2>Career discovery</h2>
          <p className="intro">Choose the kind of work you want to do and set your starting point.</p>
          <form onSubmit={discover} className="card">
            <fieldset>
              <legend>What do you want to work on?</legend>
              <div className="track-grid">
                {tracks.map((item) => (
                  <label className="track-option" key={item.id}>
                    <input type="radio" name="track" value={item.id} checked={(interest || track.id) === item.id} onChange={() => setInterest(item.id)} />
                    <span className="track-icon" aria-hidden="true">{item.icon}</span>
                    <strong>{item.title}</strong><small>{item.focus}</small>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="form-actions">
              <label>Experience level
                <select value={experience || state.experience} onChange={(event) => setExperience(event.target.value)}>
                  <option value="beginner">I’m just starting</option>
                  <option value="practicing">I’ve practiced the basics</option>
                </select>
              </label>
              <button className="button primary" type="submit">Set my career track</button>
            </div>
            <p className="notice" role="status">{notice}</p>
          </form>
        </section>

        <section className="section" id="skills">
          <h2>Skill gap analysis</h2>
          <p className="intro">{track.title} · Rate each skill to find where to focus first.</p>
          <div className="card skill-grid">
            {track.skills.map((skill, index) => (
              <div className="skill" key={skill}>
                <label htmlFor={`rating-${index}`}>{skill}</label>
                <select id={`rating-${index}`} value={ratings[index]} onChange={(event) => {
                  const rating = Number(event.target.value);
                  save((previous) => ({
                    ...previous, ratings: {
                      ...previous.ratings,
                      [track.id]: (previous.ratings[track.id] ?? ratings).map((value, position) => position === index ? rating : value),
                    },
                  }));
                }}>{levels.map((level, value) => <option value={value} key={level}>{level}</option>)}</select>
                <progress aria-label={skill + " readiness"} value={ratings[index]} max={2} />
              </div>
            ))}
          </div>
          <p className="hint">{priorities[0].rating === 2 ? "You’ve marked all four skills as ready to apply. Put them to work in a project." : "Start with " + priorities[0].skill + "."}</p>
        </section>

        <section className="section" id="projects">
          <h2>Project Lab</h2>
          <p className="intro">Practice {track.title} skills with projects you can finish and show.</p>
          <div className="two-up">
            {track.projects.map((project, index) => {
              const id = track.id + ":" + index;
              return <article className="card project" key={id}>
                <h3>{project.title}</h3><p>{project.brief}</p>
                <button type="button" className="button secondary" disabled={Boolean(state.projects[id])} onClick={() => updateProject(id, (current) => current)}>{state.projects[id] ? "Saved to My Projects" : "Add project"}</button>
              </article>;
            })}
          </div>
          <h3 className="subheading">My Projects</h3>
          {savedProjects.length === 0 && <p className="hint">Add a project to start tracking milestones.</p>}
          <div className="two-up">
            {savedProjects.map((project) => (
              <article className="card project" key={project.id}>
                <div className="metric"><h4>{project.title}</h4><span>{project.progress.checked.length}/{project.milestones.length}</span></div>
                <fieldset className="checklist">
                  <legend className="sr-only">{project.title} milestones</legend>
                  {project.milestones.map((milestone, index) => <label key={milestone}><input type="checkbox" checked={project.progress.checked.includes(index)} onChange={() => updateProject(project.id, (current) => ({ ...current, checked: toggle(current.checked, index) }))} />{milestone}</label>)}
                </fieldset>
                <label>Project URL <input type="url" placeholder="https://…" value={project.progress.link} onChange={(event) => {
                  const link = event.target.value;
                  updateProject(project.id, (current) => ({ ...current, link }));
                }} /></label>
                {project.progress.link && !safeLink(project.progress.link) && <p className="hint">Enter a complete HTTP or HTTPS URL.</p>}
                <button className="text-button" type="button" onClick={() => {
                  if ((project.progress.checked.length || project.progress.link) && !window.confirm("Remove this project and its milestone progress?")) return;
                  save((previous) => {
                    const projects = { ...previous.projects };
                    delete projects[project.id];
                    return { ...previous, projects };
                  });
                }}>Remove project</button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="roadmap">
          <h2>Roadmap builder</h2>
          <p className="intro">Plan your learning and check off each week as you go.</p>
          <div className="card">
            <fieldset className="duration">
              <legend>Plan length</legend>
              {durations.map((weeks) => (
                <label key={weeks}><input type="radio" name="weeks" checked={state.weeks === weeks} onChange={() => save((previous) => ({ ...previous, weeks }))} />{weeks} weeks</label>
              ))}
            </fieldset>
            <div className="metric roadmap-progress"><label htmlFor="roadmap-progress">{track.title}</label><span>{completed.length}/{state.weeks} weeks complete</span></div>
            <progress id="roadmap-progress" value={completed.length} max={state.weeks} />
            <ol className="weeks">
              {Array.from({ length: state.weeks }, (_, index) => {
                const phaseLength = state.weeks / phases.length;
                const phase = Math.floor(index / phaseLength);
                const skill = track.skills[phase];
                const [title, action] = phases[phase];
                const focus = phaseLength === 1 ? title : [title, "Practice and review", "Apply and document"][index % phaseLength];
                return <li key={index}>
                  <label><input type="checkbox" checked={completed.includes(index)} onChange={() => save((previous) => ({
                    ...previous, plans: { ...previous.plans, [planKey]: toggle(previous.plans[planKey] ?? [], index) },
                  }))} /><span><small>Week {index + 1}</small><strong>{focus} · {skill}</strong><span>{action}</span></span></label>
                </li>;
              })}
            </ol>
          </div>
        </section>

        <section className="section" id="portfolio">
          <h2>Portfolio</h2>
          <p className="intro">Your completed projects and self-assessed skills appear here automatically.</p>
          <div className="card portfolio">
            <label>Display name <input placeholder="Your name" maxLength={80} value={state.name} onChange={(event) => {
              const name = event.target.value;
              save((previous) => ({ ...previous, name }));
            }} /></label>
            <div className="portfolio-content">
              <h3>{state.name.trim() || "My portfolio"}</h3>
              <p>{track.title}</p>
              {portfolioSkills.length > 0 && <ul className="pills" aria-label="Skills you can apply">{portfolioSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>}
              {portfolio.length ? portfolio.map((project) => (
                <article className="portfolio-project" key={project.id}>
                  <h4>{project.title}</h4><p>{project.track} · {project.brief}</p>
                  {safeLink(project.progress.link) && <a href={safeLink(project.progress.link)} target="_blank" rel="noopener noreferrer">View project ↗</a>}
                </article>
              )) : <p className="hint">Complete all milestones on a saved project to add it here.</p>}
            </div>
            <button className="button primary" onClick={exportPortfolio}>Download portfolio (.md)</button>
          </div>
        </section>
      </main>
      <footer className="container footer"><strong>SkillSaathi AI</strong><span>Progress is saved in this browser.</span></footer>
    </div>
  );
}
