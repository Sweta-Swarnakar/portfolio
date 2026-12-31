import React, { useEffect, useState } from 'react';
import HeaderButton from '../layouts/HeaderButton'
import { header } from '../../profile'



const Header = () => {
    const [dark, setDark] = useState(false);

    const applyDarkMode = (enabled) => {
        document.documentElement.classList.toggle('dark-mode', enabled);
        ['not-dark', 'not-dark2'].forEach((id) => {
            const element = document.getElementById(id);
            if (element) element.classList.toggle('inverse-dark', enabled);
        });
        document.querySelectorAll('.img-pro').forEach((element) => element.classList.toggle('inverse-dark', enabled));
        setDark(enabled);
        try { window.localStorage.setItem('mode', enabled ? 'Dark' : 'Light'); } catch (_) { /* Storage can be unavailable in private browsing. */ }
    };

    useEffect(() => {
        let savedMode = null;
        try { savedMode = window.localStorage.getItem('mode'); } catch (_) { /* Use the system setting when storage is unavailable. */ }
        const enabled = savedMode ? savedMode === 'Dark' : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (enabled) applyDarkMode(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const scrollTo = () => {
        window.scrollTo({
            top: 100000,
            left: 0,
            behavior: "smooth"
        })
    }

    return (
        <div id="home">
             
            <div className="Header">
                <h1>{ `I'm ${header.name}` }</h1>
            <p className="line-1 anim-typewriter">welcome to my portfolio.... </p>
            
            <label className="switch">
           
            {/* <div>
                    {social.resume && <a title="Download Resume" target="_blank" href={social.resume} download><button className='res'>Resume</button></a>}
            </div> */}
                <input id="mode-switch" aria-label="Toggle dark mode" checked={dark} onChange={(event) => applyDarkMode(event.target.checked)} type="checkbox"/>
                <span className="slider round"></span>
            </label>
            
            
            <HeaderButton/>

            
            </div>

            
            <img id="not-dark" onClick={scrollTo} alt="Contact Me" title="Contact Me" className="gtp" src="doll.png"></img>
           
        </div>

    )
    
}

export default Header;
