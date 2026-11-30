import React from 'react'
import styled from 'styled-components'
import {motion} from 'framer-motion'
import Avatar from '../subComponents/Avatar'
import { NavLink } from 'react-router-dom'
import { profile } from '../data/profile'
import { introHeight } from '../breakpoints'


const Box = styled(motion.div)`

position: absolute;
left: 50%;
top: 50%;
transform: translate(-50%, -50%);


width: min(65vw, 1080px);
height:55vh;
display: flex;


background: linear-gradient(
    to right,
    #1FD1B0 50%,
    #FF7A1A 50%) bottom,
    linear-gradient(
    to right,
    #7B4DFF 50%,
    #FFC83D 50%) top;
    background-repeat: no-repeat;
background-size: 100% 3px;
    border-left: 3px solid #1FD1B0;
    border-right: 3px solid #FF7A1A;
    box-shadow: 0 0 40px rgba(123,77,255,0.25);


    z-index:1;

@media (max-width: 599px) and (min-height: 561px){
    width: 90vw;
    height: 40vh;
}
@media (max-width: 599px) and (min-height: 561px) and (max-height: 700px){
    height: 47vh;
}
@media (max-width: 599px) and (max-height: 560px){
    width: 66vw;
    height: 56vh;
}
@media (max-height: 560px){
    height: 58vh;
}
@media (max-height: 380px){
    height: 50vh;
}
`
const SubBox = styled.div`
width: 50%;
position: relative;
display: flex;

.pic{
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translate(-50%,0%);
    width: 100%;
    height: auto;
}
`

const CTA = styled.div`
display: flex;
flex-wrap: wrap;
gap: 0.6rem;

@media (max-height: 380px){
    flex-wrap: nowrap;
    gap: 0.4rem;
}
`

const Work = styled(NavLink)`
align-self: flex-start;
padding: 0.45rem 1.2rem;
border-radius: 999px;
background: #1FD1B0;
color: #1A1033;
font-size: 1rem;
font-weight: 700;
text-decoration: none;
transition: transform .2s ease, box-shadow .2s ease;

&:hover{
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(31,209,176,0.45);
}

@media (max-width: 599px){
    font-size: 0.8rem;
    padding: 0.35rem 0.8rem;
}
@media (max-height: 560px){
    font-size: 0.75rem;
    padding: 0.25rem 0.7rem;
}
`

const CV = styled.a`
align-self: flex-start;
padding: 0.45rem 1.2rem;
border-radius: 999px;
background: linear-gradient(90deg, #FF7A1A, #FF4D8D);
color: #1A1033;
font-size: 1rem;
font-weight: 700;
text-decoration: none;
transition: transform .2s ease, box-shadow .2s ease;

&:hover{
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(255,122,26,0.45);
}

@media (max-width: 599px){
    font-size: 0.8rem;
    padding: 0.35rem 0.8rem;
}
@media (max-height: 560px){
    font-size: 0.75rem;
    padding: 0.25rem 0.7rem;
}
`

const Text = styled.div`
font-size: calc(1em + 1.5vw);
color: ${props => props.theme.body};
padding: 2rem;
cursor: pointer;

display: flex;
flex-direction: column;
justify-content: space-evenly;

&>h1{
    margin: 0;
    font-size: 1em;
    font-weight: 500;
    display: flex;
    flex-direction: column;
    gap: 1em;
}
&>h1 .hi{
    font-size: 2em;
    font-weight: 700;
    line-height: 1;
    background: linear-gradient(90deg, #FFC83D, #FF7A1A 55%, #FF4D8D);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
&>h1 .name{
    font-size: 1.17em;
    color: ${props => props.theme.body};
}

&>.sub{
    margin: 0;
    color: ${props => `rgba(${props.theme.bodyRgba},0.72)` };
    font-size: calc(0.5rem + 1.5vw);
    font-weight:300;

}

@media (max-width: 599px) and (max-height: 700px){
    padding: 0.7rem 0.7rem;
    &>.sub{ font-size: 0.72rem; line-height: 1.3; }
}
@media (max-width: 599px){
    padding: 1rem 0.7rem;
    font-size: clamp(0.85rem, 0.8em + 1.5vw, 1.5rem);
}
@media (max-height: 560px){
    padding: 0.6rem 1rem;
    font-size: calc(0.7em + 1.2vh);
    &>.sub{ font-size: calc(0.4rem + 1.6vh); }
}
@media (max-height: 380px){
    &>.sub{ display: none; }
}



`

const Intro = () => {
    return (
        <Box
        initial={{height:0}}
        animate={{height: introHeight()}}
        transition={{ type: 'spring', duration:2, delay:1 }}
        >
            <SubBox>
                <Text>
                    <h1><span className="hi">Hi,</span> <span className="name">I'm Harshal.</span></h1>
                    <p className="sub">{profile.headline} Based in {profile.location}.</p>
                    <CTA>
                        <Work to="/work">View Work</Work>
                        <CV href={profile.cv} download onClick={(e) => e.stopPropagation()}>Download CV</CV>
                    </CTA>
                </Text>
            </SubBox>
            <SubBox>
                <motion.div
                style={{width:'100%'}}
                initial={{opacity:0}}
        animate={{opacity: 1}}
        transition={{ duration:1, delay:2 }}
                >
                    <Avatar />
                </motion.div>
            </SubBox>
        </Box>
    )
}

export default Intro
