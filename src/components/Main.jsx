import { motion } from 'framer-motion'
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styled, { keyframes } from 'styled-components'
import LogoComponent from '../subComponents/LogoComponent'
import PowerButton from '../subComponents/PowerButton'
import SocialIcons from '../subComponents/SocialIcons'
import { YinYang } from './AllSvgs'
import Intro from './Intro'
import { profile } from '../data/profile'
;


const MainContainer = styled.div`
background:
  radial-gradient(circle at 88% 12%, rgba(255,122,26,0.28), transparent 38%),
  radial-gradient(circle at 70% 95%, rgba(123,77,255,0.22), transparent 42%),
  linear-gradient(135deg, #FFF8F1 0%, #FFEBDD 55%, #F0E8FF 100%);
width: 100%;
height: 100vh;
height: 100dvh;
overflow:hidden;

position: relative;

@media (max-height: 360px){
  /* extremely short windows (e.g. 400% zoom): let the page scroll instead of overlapping */
  height: auto;
  min-height: 400px;
  overflow-y: auto;
}

@media (max-width: 599px){
  h2{ font-size: 1.15rem; }
}

h2,h3,h4,h5,h6{
  font-family:'Karla', sans-serif ;
  font-weight:500;
}
`

const Container = styled.div`
padding: 2rem;
`

const Hero = styled(motion.div)`
position: absolute;
top: max(11%, calc(4.8rem + var(--safe-top)));
left: 0;
right: 0;
margin: 0 auto;
width: min(92vw, 720px);
text-align: center;
z-index: 2;
display: flex;
flex-direction: column;
align-items: center;
gap: 0.9rem;
opacity: ${props => props.click ? 0 : 1};
visibility: ${props => props.click ? 'hidden' : 'visible'};
transition: opacity .5s ease, visibility .5s;
/* the text never blocks the yin-yang button underneath; only its own links are clickable */
pointer-events: none;
.cta a{ pointer-events: auto; }

h1{
  font-family: 'Karla', sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 5.2vw, 3.7rem);
  line-height: 1;
  letter-spacing: -0.02em;
  background: linear-gradient(90deg, #D9560A, #6A3DE8 70%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.role{
  font-family: 'Karla', sans-serif;
  font-size: clamp(1rem, 1.9vw, 1.35rem);
  line-height: 1.4;
  max-width: 34rem;
  color: #1A1033;
}
.chip{
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.9rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.7);
  border: 1px solid rgba(123,77,255,0.35);
  font-size: 0.9rem;
  color: #1A1033;
}
.chip i{
  width: 9px; height: 9px; border-radius: 50%;
  background: #1FD1B0;
  box-shadow: 0 0 0 4px rgba(31,209,176,0.25);
}
.open{
  background: #1FD1B0; border-color: #1FD1B0; font-weight: 700;
}
.cta{
  display: flex; flex-wrap: wrap; gap: 0.7rem; justify-content: center;
}
.cta a{
  padding: 0.6rem 1.5rem;
  border-radius: 999px;
  font-weight: 700;
  font-family: 'Karla', sans-serif;
  text-decoration: none;
  color: #1A1033;
  background: linear-gradient(90deg, #FF7A1A, #FF4D8D);
  transition: transform .2s ease, box-shadow .2s ease;
}
.cta a.ghost{
  background: transparent;
  color: #1A1033;
  border: 2px solid #7B4DFF;
}
.cta a:hover{
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(255,122,26,0.4);
}

@media (max-width: 599px){
  top: max(10%, calc(5.2rem + var(--safe-top)));
  gap: 0.7rem;
  .chip{ font-size: 0.8rem; }
}
@media (max-width: 599px) and (max-height: 700px){
  .chip{ display: none; }
}
@media (max-height: 560px){
  /* short landscape screens: text on the left, the yin-yang on the right */
  top: calc(4.8rem + var(--safe-top));
  left: calc(5rem + var(--safe-left));
  right: auto;
  margin: 0;
  width: min(56vw, 560px);
  text-align: left;
  align-items: flex-start;
  gap: 0.5rem;
  .chip{ display: none; }
  h1{ font-size: clamp(1.5rem, 5vh, 2.2rem); }
  .role{ font-size: 0.9rem; }
  .cta{ justify-content: flex-start; }
  .cta a{ padding: 0.35rem 1rem; font-size: 0.85rem; }
}
`

const Contact = styled(NavLink)`
color: ${props => props.theme.text};
transition: color .2s ease;
&:hover{ color: #FF7A1A; }
position: absolute;
top: calc(2rem + var(--safe-top));
right: calc(1rem + 2vw + var(--safe-right));
text-decoration: none;
z-index:1;
`
const EXPERIENCE = styled(NavLink)`
color: ${props => props.theme.text};
transition: color .2s ease;
&:hover{ color: #7B4DFF; }
position: absolute;
top: 50%;
right: calc(1rem + 2vw);
transform: rotate(90deg) translate(-50%, -50%);
text-decoration: none;
z-index:1;

@media (max-width: 599px) and (min-height: 561px){
    top: auto;
    right: auto;
    left: 75%;
    bottom: calc(9.6rem + var(--safe-bottom));
    transform: translateX(-50%);
    white-space: nowrap;
}
@media (max-width: 599px) and (min-height: 561px) and (max-height: 700px){
    left: 37.5%;
    bottom: calc(6.2rem + var(--safe-bottom));
    color: ${props => props.click ? props.theme.body : props.theme.text};
}
`
const WORK = styled(NavLink)`
color: ${props => props.click ? props.theme.body : props.theme.text};
transition: color .2s ease;
&:hover{ color: ${props => props.click ? '#1FD1B0' : '#FF7A1A'}; }

position: absolute;
top: 50%;
left: calc(1rem + 2vw);
transform: translate(-50%, -50%) rotate(-90deg) ;
text-decoration: none;
z-index:1;

@media (max-width: 599px) and (min-height: 561px){
    top: auto;
    left: 25%;
    bottom: calc(9.6rem + var(--safe-bottom));
    transform: translateX(-50%);
}
@media (max-width: 599px) and (min-height: 561px) and (max-height: 700px){
    left: 12.5%;
    bottom: calc(6.2rem + var(--safe-bottom));
}

@media (max-height: 560px){
    top: 34%;
}
`

const BottomBar = styled.div`
position: absolute;
bottom: calc(3.6rem + var(--safe-bottom));
left: 0;
right: 0;
width: 100%;

display: flex;
justify-content: space-evenly;

@media (max-width: 599px) and (min-height: 561px){
    justify-content: space-around;
    bottom: calc(6.2rem + var(--safe-bottom));
}
@media (max-width: 599px) and (min-height: 561px) and (max-height: 700px){
    left: 50%;
    width: 50%;
    &>a{ color: ${props => props.theme.text}; }
}
@media (max-height: 560px){
    bottom: calc(3.2rem + var(--safe-bottom));
}
`

const ABOUT = styled(NavLink)`
color: ${props => props.click ? props.theme.body : props.theme.text};
transition: color .2s ease;
&:hover{ color: ${props => props.click ? '#1FD1B0' : '#FF7A1A'}; }
text-decoration: none;
z-index:1;
`
const SKILLS = styled(NavLink)`
color: ${props => props.theme.text};
transition: color .2s ease;
&:hover{ color: #7B4DFF; }
text-decoration: none;
z-index:1;
`

const scroll = keyframes`
from{ transform: translateX(0); }
to{ transform: translateX(-50%); }
`

const Strip = styled.div`
position: absolute;
bottom: 0;
left: 0;
right: 0;
height: calc(2.7rem + var(--safe-bottom));
padding-bottom: var(--safe-bottom);
box-sizing: border-box;
overflow: hidden;
z-index: 4;
display: flex;
align-items: center;
border-top: 2px solid transparent;
border-image: linear-gradient(90deg, #FFC83D, #FF7A1A, #7B4DFF, #1FD1B0) 1;
backdrop-filter: blur(6px);
`
const Track = styled.ul`
display: flex;
gap: 0.8rem;
width: max-content;
list-style: none;
animation: ${scroll} 32s linear infinite;

${Strip}:hover &{
    animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce){
    animation: none;
}
`
const Chip = styled.li`
padding: 0.15rem 0.9rem;
border-radius: 999px;
background: ${props => props.bg};
color: #1A1033;
font-weight: 700;
font-size: 0.9rem;
font-family: 'Karla', sans-serif;
white-space: nowrap;
`
const CHIP_COLORS = ['#FFC83D', '#FF7A1A', '#9B7BFF', '#1FD1B0', '#FF8FB8'];

const rotate = keyframes`
from{
    transform: rotate(0);
}
to{
    transform: rotate(360deg);
}
`

const Center = styled.button`
position: absolute;
top: ${props => props.click ? '85%' :'68%'  };
left: ${props => props.click ? '92%' :'50%'  };
transform: translate(-50%,-50%);
border: none;
&:focus-visible{
    outline: 3px solid #FF7A1A;
    outline-offset: 8px;
    border-radius: 50%;
}
background-color: transparent;
cursor: pointer;

display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
transition: all 1s ease;

&>:first-child{
    width: ${props => props.click ? '120px' :'min(180px, 21vh)'  };
    height: ${props => props.click ? '120px' :'min(180px, 21vh)'  };
}

@media (max-width: 599px) and (min-height: 561px){
    z-index: 2;
    top: ${props => props.click ? '17%' :'64%'  };
    left: 50%;
    &>:first-child{
        width: ${props => props.click ? '72px' :'min(150px, 18vh)'  };
        height: ${props => props.click ? '72px' :'min(150px, 18vh)'  };
    }
}
@media (max-height: 560px){
    top: ${props => props.click ? '85%' :'54%'  };
    left: ${props => props.click ? '92%' :'78%'  };
    &>:last-child{ display: none; }
}

&>:first-child{
    animation: ${rotate} infinite 1.5s linear;
    filter: drop-shadow(0 0 16px rgba(123,77,255,0.55));
}

&>:last-child{
    display: ${props => props.click ? 'none' :'inline-block'  };
    padding-top: 1rem;
    color: #5B34D6;
    font-weight: 600;
}
`

const DarkDiv = styled.div`
position: absolute;
top: 0;
background: linear-gradient(160deg, #24106B 0%, #0B0820 55%, #3A0B4F 100%);
bottom: 0;
right: 50%;
width: ${props => props.click ? '50%' : '0%'};
height: ${props => props.click ? '100%' : '0%'};
z-index:1;
transition: height 0.5s ease, width 1s ease 0.5s;
`


const Main = () => {

    const [click, setClick] = useState(false);

    const handleClick = () => setClick(!click);

    return (
        <MainContainer>
         <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true">
           <defs>
             <linearGradient id="yy-grad" x1="0" y1="0" x2="1" y2="1">
               <stop offset="0" stopColor="#FFC83D" />
               <stop offset="0.45" stopColor="#FF7A1A" />
               <stop offset="1" stopColor="#7B4DFF" />
             </linearGradient>
           </defs>
         </svg>
         <DarkDiv   click={click}/>
            <Container>
            <PowerButton />
            <LogoComponent theme={click ? 'dark' :'light'}/>
            <SocialIcons theme={click ? 'dark' :'light'} lift />
           
            <Hero click={click} initial={{opacity:0, y:20}} animate={{opacity: click ? 0 : 1, y:0}} transition={{duration:0.7, delay:0.3}} aria-hidden={click}>
                <p className="chip"><i aria-hidden="true" />{profile.status} · {profile.location}</p>
                {profile.availability ? <p className="chip open">{profile.availability}</p> : null}
                <h1>{profile.name}</h1>
                <p className="role">{profile.headline}</p>
                <div className="cta">
                    <NavLink to="/work">View Work</NavLink>
                    <NavLink className="ghost" to="/contact">Contact</NavLink>
                </div>
            </Hero>

            <Center click={click} onClick={handleClick} type="button" aria-expanded={click} aria-label={click ? 'Close the introduction' : 'Meet me: open the introduction'}>
                <YinYang width={click ? 120 : 180} height={click ? 120 : 180} fill='url(#yy-grad)' aria-hidden="true" />
                <span>Meet me</span>
            </Center>

            <Contact to="/contact">
                <motion.h2
                initial={{
                    y:-200,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                animate={{
                    y:0,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}} tabIndex={-1}
                
                >
                    Contact
                </motion.h2>
            </Contact>
            <EXPERIENCE to="/experience" click={+click}>
                <motion.h2
                initial={{
                    y:-200,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                animate={{
                    y:0,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}} tabIndex={-1}
                >
                    Experience
                </motion.h2>
            </EXPERIENCE>
            <WORK to="/work" click={+click}>
                <motion.h2
                initial={{
                    y:-200,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                animate={{
                    y:0,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                 whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}} tabIndex={-1}
                >
                    Work
                </motion.h2>
            </WORK>
            <BottomBar>
            <ABOUT to="/about" click={+click}>
                <motion.h2
                initial={{
                    y:200,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                animate={{
                    y:0,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                 whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}} tabIndex={-1}
                >
                    About
                </motion.h2>
            </ABOUT>
            <SKILLS to="/skills">
                <motion.h2
                initial={{
                    y:200,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                animate={{
                    y:0,
                    transition: { type:'spring', duration: 1.5, delay:1}
                }}
                 whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}} tabIndex={-1}
                >
                    Skills
                </motion.h2>
            </SKILLS>

            </BottomBar>

            </Container>
            {click ? <Intro click={click} /> : null }
            <Strip aria-label="Technologies I work with">
                <Track>
                    {[...profile.tech, ...profile.tech].map((t, i) => (
                        <Chip key={i} bg={CHIP_COLORS[i % CHIP_COLORS.length]} aria-hidden={i >= profile.tech.length}>{t}</Chip>
                    ))}
                </Track>
            </Strip>
        </MainContainer>
    )
}

export default Main
