import React from 'react';
import './Navbar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

const Navbar = () => {
  return (
    <div className='Navbar'>
      <div className="logo">Password <span>&lt;OP&gt;</span></div>
      <div className="github" onClick={() => window.open('https://github.com/dheerajsai24', '_blank')} style={{ cursor: 'pointer' }}>
        <FontAwesomeIcon icon={faGithub} /> GitHub
      </div>
    </div>
  );
};

export default Navbar;