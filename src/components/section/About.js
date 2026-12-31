import React from 'react'
import Skills from '../layouts/Skills'
import { about, skillsBar, section2title } from '../../profile'

const About = () => {
    const groups = [
        { title: "Frontend Development", skills: skillsBar.slice(0, 6) },
        { title: "Backend Development", skills: skillsBar.slice(6, 10) },
        { title: "Databases and Caching", skills: skillsBar.slice(10, 13) },
        { title: "Tools and Platforms", skills: skillsBar.slice(13) },
    ];
    return (
        <div id="about" className="effect2">
            <div data-aos="zoom-in-up" data-aos-once="true" className="row">
            <div className="col-12 d-none d-md-block offset-md-1 col-md-4 Photo" id="not-dark2" role="img" aria-label="Portrait of Sweta Swarnakar"></div>
            <div className="col-12 offset-md-1 col-md-6 about">
                <div className="About-title-box">
                <h1 id="About" className="red-line">{section2title}</h1>
                </div>
                <p className="lead about-text">
                    {about.paragraph}  
                </p>
            </div>
            </div>
            <h2 id="skills" className='skillIcon'>Skills</h2>
            <div>
                {groups.map((group) => <div key={group.title}>
                    <h3 className="skill-category-title">{group.title}</h3>
                    <div className="row d-flex justify-content-center skills">
                        {group.skills.map((x) => <Skills key={x.name} faClass={x.faClass} svg={x.svg} label={x.name} />)}
                    </div>
                </div>)}
            </div>
        </div>
    )
}

export default About
