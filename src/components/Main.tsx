import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          {/* <img src="" alt="Avatar" /> */}
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/BhagyarajDev" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="www.linkedin.com/in/bhagya-raj-65876b168" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>BhagyaRaj</h1>
          <p>React Developer & UI/UX Designer</p>
          <div className="mobile_social_icons">
            <a href="https://github.com/BhagyarajDev" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="www.linkedin.com/in/bhagya-raj-65876b168" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;