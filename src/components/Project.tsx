import React from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import mock05 from '../assets/images/mock05.png';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import mock08 from '../assets/images/Screenshot 2025-10-17 230958.png';
import mock09 from '../assets/images/Screenshot 2025-10-17 230159.png';
import mock10 from '../assets/images/Screenshot 2024-11-01 221550.png';

import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://www.thecqube.com/" target="_blank" rel="noreferrer"><img src={mock10} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://www.thecqube.com/" target="_blank" rel="noreferrer"><h2>Cqube</h2></a>
                <p>Cqube is my main project and it is all about student monitoring system for validate student Day by Day activity,assignment and attendence of the student the skill used inside is React ,Javscript,Tailwind Css, HTML5,CSS3 Node js,Express js ,Mongodb</p>
            </div>
             <div className="project">
                <a href="https://precious-nasturtium-326e13.netlify.app/" target="_blank" rel="noreferrer"><img src={mock09} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://precious-nasturtium-326e13.netlify.app/" target="_blank" rel="noreferrer"><h2>Netflix Ui</h2></a>
                <p>It's a simple Netflix UI-creating project using REACT, for the styling, using CSS, and Axios are used for HTTP requests. Used API integration with the help of TMDB site and using react youtube.</p>
            </div>
            <div className="project">
                <a href="https://dancing-brigadeiros-1da5c0.netlify.app/" target="_blank" rel="noreferrer"><img src={mock08} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://dancing-brigadeiros-1da5c0.netlify.app/" target="_blank" rel="noreferrer"><h2>Tingdog</h2></a>
                <p>In this project, it is a static website for dog price and the features of the dog.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;