import React from "react";

const Project = ({ id, name, des, url, skills, link }) => {
  const demoUrl = typeof url === "string" ? url.trim() : "";
  const repositoryUrl = typeof link === "string" ? link.trim() : "";
  return <div data-aos="fade-up" className="col-12 col-lg-4 project-card">
    <div className="image-project"><div className={`img-pro ${id}`} role="img" aria-label={`${name} project screenshot`} /></div>
    {demoUrl ? <a title={`View ${name} live demo`} className="project-name" rel="noopener noreferrer" target="_blank" href={demoUrl}><h2>{name}</h2></a> : <h2>{name}</h2>}
    <h3><b>Description:</b> {des}</h3>
    {skills && <h3><b>Tech Stacks:</b> {Array.isArray(skills) ? skills.join(", ") : skills}</h3>}
    <div className="project-links" aria-label={`${name} links`}>
      {demoUrl && <a title={`${name} live demo`} aria-label={`${name} live demo`} href={demoUrl} target="_blank" rel="noopener noreferrer"><i className="fas fa-external-link-alt fa-lg" aria-hidden="true"/><span className="sr-only">{name} live demo</span></a>}
      {repositoryUrl && <a title={`${name} GitHub repository`} aria-label={`${name} GitHub repository`} href={repositoryUrl} target="_blank" rel="noopener noreferrer"><i className="fab fa-github fa-lg" aria-hidden="true"/><span className="sr-only">{name} GitHub repository</span></a>}
    </div>
  </div>;
};

export default Project;
