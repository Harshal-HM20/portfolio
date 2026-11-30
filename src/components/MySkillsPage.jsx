import React from 'react'
import styled, { ThemeProvider } from 'styled-components'
import {lightTheme} from './Themes';
import { Design, Develope} from './AllSvgs';


import LogoComponent from '../subComponents/LogoComponent';
import SocialIcons from '../subComponents/SocialIcons';
import PowerButton from '../subComponents/PowerButton'
import BackButton from '../subComponents/BackButton';
import ParticleComponent from '../subComponents/ParticleComponent';
import BigTitle from '../subComponents/BigTitlte'

const Box = styled.div`
background:
  radial-gradient(circle at 10% 15%, rgba(255,122,26,0.28), transparent 38%),
  radial-gradient(circle at 90% 85%, rgba(123,77,255,0.25), transparent 42%),
  linear-gradient(135deg, #FFF8F1, #F3ECFF);
width: 100%;
min-height: 100vh;
box-sizing: border-box;
padding: 6rem 0 5rem;
position: relative;
overflow: hidden;
display: flex;
justify-content: space-evenly;
align-items: center;

@media (max-width: 899px){
    flex-direction: column;
    padding: 6rem 0 calc(8rem + var(--safe-bottom));
    gap: 1.5rem;
}
`

const Main = styled.div`
border: 2px solid transparent;
color: ${props => props.theme.text};
background:
  linear-gradient(#FFFDFB, #FFFDFB) padding-box,
  linear-gradient(135deg, #FF7A1A, #7B4DFF, #1FD1B0) border-box;
box-shadow: 0 10px 30px rgba(123,77,255,0.15);
transition: all .25s ease;
padding: 2rem;
box-sizing: border-box;
width: clamp(300px, 34vw, 480px);
min-height: 60vh;
z-index:3;
line-height: 1.5;
cursor: pointer;

font-family: 'Ubuntu Mono',monospace;
display: flex;
flex-direction: column;
justify-content: space-between;

@media (max-width: 899px){
    width: 84vw;
    min-height: 0;
    padding: 1.2rem;
}

&:hover{
    color: #fff;
    background:
      linear-gradient(135deg, #7B4DFF, #3A1FA8) padding-box,
      linear-gradient(135deg, #FF7A1A, #FFC83D) border-box;
    transform: translateY(-4px);
    box-shadow: 0 18px 40px rgba(123,77,255,0.35);
}
`

const Title = styled.h2`
display: flex;
justify-content: center;
align-items: center;
font-size: calc(1em + 1vw);

&>*:first-child{
    fill: #FF7A1A;
}
${Main}:hover &{
    &>*:first-child{
        fill:#FFC83D;
    }
}

&>*:first-child{
margin-right: 1rem;
}
`

const Description = styled.div`
color: ${props => props.theme.text};
font-size: clamp(0.95rem, 0.55em + 0.55vw, 1.2rem);
padding: 0.5rem 0;

@media (max-width: 899px){
    font-size: 0.95rem;
}


${Main}:hover &{
   
        color:#fff;
    
}

strong{
    color: #6A3DE8;
    margin-bottom: 1rem;
    text-transform: uppercase;
}
${Main}:hover & strong{
    color: #FFC83D;
}
ul,p{
    margin-left: 2rem;
}
`

const MySkillsPage = () => {
    return (
        <ThemeProvider theme={lightTheme}>
<Box>

<LogoComponent theme='light'/>
<SocialIcons theme='light'/>
<PowerButton />
        <BackButton />
<ParticleComponent theme='light' />
            <Main>
<Title>
    <Develope width={40} height={40} /> Full-Stack Developer
</Title>
<Description>
I build web apps end to end, from the React front end to Node.js, Express and PHP back ends.
</Description>
<Description>
<strong>Skills</strong>
<p>
HTML, CSS, JavaScript, Bootstrap, React, Node.js, Express.js, PHP, CodeIgniter, C, C++, Python.
</p>
</Description>
<Description>
<strong>Tools</strong>
<p>
phpMyAdmin, XAMPP, WordPress.
</p>
</Description>

            </Main>
            <Main>
<Title>
    <Design width={40} height={40} /> Data &amp; CMS
</Title>
<Description>
I store, manage and report on data, and I build on WordPress.
</Description>
<Description>
<strong>Databases</strong>
<p>
MySQL, PostgreSQL, SQLite.
</p>
</Description>
<Description>
<strong>Also</strong>
<ul>
    <li>WordPress plugins</li>
    <li>Power BI dashboards</li>
    <li>OOP &amp; debugging</li>
</ul>
</Description>

            </Main>

            <BigTitle text="SKILLS" top="80%" right="30%" />

        </Box>

        </ThemeProvider>
        
    )
}

export default MySkillsPage
