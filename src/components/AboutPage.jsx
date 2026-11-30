import React from 'react'
import styled, { keyframes, ThemeProvider } from 'styled-components'
import {DarkTheme} from './Themes';


import LogoComponent from '../subComponents/LogoComponent';
import SocialIcons from '../subComponents/SocialIcons';
import PowerButton from '../subComponents/PowerButton'
import BackButton from '../subComponents/BackButton';
import ParticleComponent from '../subComponents/ParticleComponent';
import BigTitle from '../subComponents/BigTitlte'
import astronaut from '../assets/Images/spaceman.png'
import { profile } from '../data/profile'
import Credibility from '../subComponents/Credibility'

const Box = styled.div`
background:
  radial-gradient(circle at 12% 18%, rgba(123,77,255,0.35), transparent 40%),
  radial-gradient(circle at 88% 85%, rgba(255,122,26,0.22), transparent 42%),
  ${props => props.theme.body};
width: 100%;
min-height: 100vh;
box-sizing: border-box;
padding: 10rem 0 7rem;
position: relative;
overflow: hidden;

@media (max-width: 899px){
    padding: 8rem 0 calc(6.5rem + var(--safe-bottom));
    display: flex;
    flex-direction: column;
    align-items: center;
}
`
const float = keyframes`
0% { transform: translateY(-10px) }
50% { transform: translateY(15px) translateX(15px) }
100% { transform: translateY(-10px) }

`
const Spaceman = styled.div`
position: absolute;
top: 10%;
right: 5%;
width: 20vw;
animation: ${float} 4s ease infinite;
@media (max-width: 899px){
    width: 34vw;
    top: 3rem;
    right: 3%;
    opacity: 0.55;
}
img{
    width: 100%;
    height: auto;
}
`
const Main =  styled.div`
  border: 2px solid transparent;
  border-image: linear-gradient(135deg, #FF7A1A, #7B4DFF 55%, #1FD1B0) 1;
  background: rgba(11,8,32,0.55);
  box-shadow: 0 0 40px rgba(123,77,255,0.25);
  color: ${(props) => props.theme.text};
  padding: 2rem;
  width: min(50vw, 780px);
  min-height: 60vh;
  z-index: 3;
  line-height: 1.5;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: clamp(0.95rem, 0.55rem + 0.9vw, 1.35rem);

 backdrop-filter: blur(4px);
  box-sizing: border-box;
  position: relative;
  margin-left: calc(5rem + 5vw);

  @media (max-width: 899px) {
    width: 88vw;
    margin: 0 auto;
    min-height: 0;
    padding: 1.2rem;
    font-size: 0.95rem;
  }
  font-family: 'Ubuntu Mono', monospace;
  font-style: italic;
`




const Learning = styled.div`
  margin-top: 1.4rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-style: normal;
  font-size: 0.9em;

  strong {
    color: #FFC83D;
    margin-right: 0.3rem;
  }
  span {
    padding: 0.15rem 0.8rem;
    border-radius: 999px;
    border: 1px solid #1FD1B0;
    color: #1FD1B0;
  }
`

const Resume = styled.a`
  position: fixed;
  right: calc(1rem + 2vw + var(--safe-right));
  bottom: calc(1.5rem + var(--safe-bottom));
  z-index: 3;

  @media (max-width: 899px) {
    position: relative;
    right: auto;
    bottom: auto;
    margin: 1.5rem auto 0;
  }
  padding: 0.5rem 1.2rem;
  border: 2px solid #FF7A1A;
  background: #FF7A1A;
  color: #1A1033;
  font-weight: 700;
  text-decoration: none;
  font-family: 'Ubuntu Mono', monospace;
  transition: all .2s ease;

  &:hover {
    background: transparent;
    color: #FF7A1A;
    box-shadow: 0 0 18px rgba(255,122,26,0.45);
  }
`

const AboutPage = () => {
    return (
        <ThemeProvider theme={DarkTheme}>
<Box>

<LogoComponent theme='dark'/>
<SocialIcons theme='dark'/>
<PowerButton />
        <BackButton />
<ParticleComponent theme='dark' />

        <Spaceman>
            <img src={astronaut} alt="spaceman" />
        </Spaceman>    
        <Main>
          <div>
            I'm a Junior Software Engineer building full-stack web apps with
            React, Node.js, Express.js and PHP, plus CodeIgniter, WordPress,
            MySQL and PostgreSQL.
            <br /> <br />
            At Axiom TechGuru I've worked on in-house products like Axiom Sales
            CRM, Axiom Vault and Axiom Pulse, and on client work including the
            PhiaLab plugin and the MVAS landing page.
            <br /> <br />
            I enjoy OOP, debugging and problem solving. Outside of code I like
            PC hardware.
            <Learning>
              <strong>Currently learning:</strong>
              {profile.learning.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </Learning>
          </div>
        </Main>

        <Credibility />

        <Resume href={profile.cv} download>
          Download CV
        </Resume>

        <BigTitle text="ABOUT" top="10%" left="5%" />


        </Box>

        </ThemeProvider>
        
    )
}

export default AboutPage
