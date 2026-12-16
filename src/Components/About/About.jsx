import React from 'react'
import './About.css'
import useScrollReveal from '../../Hooks/useScrollReveal'
// import html from '../../Assets/Skills/html.png'
// import css from '../../Assets/Skills/css.png'
// import js from '../../Assets/Skills/javascript.png'
import php from '../../Assets/Skills/php.png'
import java from '../../Assets/Skills/java.png'
import wp from '../../Assets/Skills/wp.png'
import oracle from '../../Assets/Skills/oracle.png'
import reactjs from '../../Assets/Skills/react.png'
import nodejs from '../../Assets/Skills/node.png'
// import expressjs from '../../Assets/Skills/express.png'
import mysql from '../../Assets/Skills/mysql.png'
import git from '../../Assets/Skills/git.png'
import accounting from '../../Assets/Skills/accounting.png'
import otbiReporting from '../../Assets/Skills/otbi-reporting.png'
import msOffice from '../../Assets/Skills/ms-office.png'
import database from '../../Assets/Skills/database.png'

const About = () => {

  useScrollReveal('.about__header', {origin: 'top'});
  useScrollReveal('.about__experiance', {origin: 'bottom'});
  useScrollReveal('.about__skills', {origin: 'bottom'});
  useScrollReveal('.skill', {origin: 'bottom'});

  return (
    <div className='about__section__container' id='about'>
        <h1 className='about__header'>About</h1>
        <div className="about__content">
            <div className="about__experiance">
                <p>I am a versatile professional with expertise in both ERP consulting and web development, delivering solutions 
                  that enhance business operations and digital experiences. In ERP, I specialize in Oracle Fusion Cloud modules 
                  such as Inventory, Purchasing, Accounts Payable, and Fixed Assets, with experience in system configuration, testing, 
                  integration, data migration, and end-user training. Simultaneously, I bring hands-on experience in web development 
                  and WordPress management, creating high-performing, secure, and user-friendly digital platforms. <br />

                  Driven by a commitment to continuous improvement and problem-solving, I strive to deliver 
                  impactful solutions that empower businesses to achieve operational excellence.</p>
            </div>
            <div className="about__skills">
              <h3>My Skills</h3>
              <div className="skills">
              <div className="skill">
                  <img src={oracle} alt="" />
                  <p>Oracle ERP</p>
                </div>
              <div className="skill">
                  <img src={accounting} alt="" />
                  <p>Accounting</p>
              </div>
              <div className="skill">
                  <img src={otbiReporting} alt="" />
                  <p>OTBI Reporting</p>
              </div>
              <div className="skill">
                  <img src={msOffice} alt="" />
                  <p>MS Office</p>
              </div>
              <div className="skill">
                  <img src={database} alt="" />
                  <p>Database</p>
              </div>
              <div className="skill">
                  <img src={mysql} alt="" />
                  <p>MySql</p>
                </div>
                <div className="skill">
                  <img src={git} alt="" />
                  <p>Git</p>
                </div>
                {/* Hidden for now
                <div className="skill">
                  <img src={html} alt="" />
                  <p>HTML</p>
                </div>
                <div className="skill">
                  <img src={css} alt="" />
                  <p>CSS</p>
                </div>
                <div className="skill">
                  <img src={js} alt="" />
                  <p>JavaScript</p>
                </div>
                */}
                <div className="skill">
                  <img src={php} alt="" />
                  <p>Php</p>
                </div>
                <div className="skill">
                  <img src={java} alt="" />
                  <p>Java</p>
                </div>
                <div className="skill">
                  <img src={wp} alt="" />
                  <p>WordPress</p>
                </div>
                <div className="skill">
                  <img src={reactjs} alt="" />
                  <p>ReactJs</p>
                </div>
                <div className="skill">
                  <img src={nodejs} alt="" />
                  <p>NodeJs</p>
                </div>
                {/* Hidden for now
                <div className="skill">
                  <img src={expressjs} alt="" />
                  <p>ExpressJs</p>
                </div>
                */}
              </div>
                {/* <p>Skills</p>
                <p>HTML</p>
                <p>CSS</p>
                <p>JavaScript</p>
                <p>PHP</p>
                <p>Java</p>
                <p>Wordpress</p>
                <p>Bootstrap</p>
                <p>Google Analytics</p>
                <p>ReactJS</p>
                <p>Node.js</p>
                <p>Express.js</p>
                <p>MySQL</p>
                <p>Git</p>
                <p>MS Office</p>
                <p>Oracle ERP - Cloud & EBS</p> */}
            </div>
        </div>
    </div>
  )
}

export default About
