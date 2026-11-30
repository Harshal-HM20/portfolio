import { motion } from 'framer-motion';
import React from 'react'
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { Github } from '../components/AllSvgs';



const ACCENTS = ['#FF7A1A', '#7B4DFF', '#1FD1B0', '#FF4D8D'];
// darker shades so coloured text stays readable on the cream cards
const INKS = ['#1A1033', '#FFFFFF', '#1A1033', '#1A1033'];
const TEXT_ACCENTS = ['#B04304', '#6A3DE8', '#08705E', '#B81C5C'];

const Box = styled(motion.li)`
width: 16rem;
background-color: ${props => props.theme.text};
color:${props => props.theme.body};
padding: 1.5rem 2rem;
margin-right: 8rem;
box-sizing: content-box;

@media (max-width: 899px), (max-height: 700px){
    margin-right: 0;
    width: min(16rem, 70vw);
}
border-radius: 0 50px 0 50px;
display: flex;
flex-direction: column;
justify-content: space-between;
gap: 0.7rem;
border: 1px solid ${props => props.theme.body};
border-top: 8px solid ${props => props.accent};
box-shadow: 0 14px 34px ${props => props.accent}33;
transition: all 0.2s ease;

&:hover{
background-color: ${props => props.accent};
color:#1A1033;
border: 1px solid ${props => props.accent};
border-top: 8px solid #1A1033;
transform: translateY(-6px);

}
`
const Thumb = styled.div`
position: relative;
width: 100%;
aspect-ratio: 16 / 10;
border-radius: 12px;
overflow: hidden;
margin-bottom: 1rem;
background: linear-gradient(135deg, ${props => props.accent}, #1A1033);
box-shadow: 0 6px 16px rgba(26,16,51,0.25);

img{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
}
.ph{
    display: grid;
    place-items: center;
    height: 100%;
    color: #fff;
    font-family: 'Karla', sans-serif;
    font-weight: 800;
    font-size: 2.6rem;
    letter-spacing: 0.06em;
}
.kind{
    position: absolute;
    top: 8px;
    left: 8px;
    padding: 2px 10px;
    border-radius: 999px;
    background: rgba(26,16,51,0.85);
    color: #fff;
    font-size: 0.72rem;
    font-family: 'Ubuntu Mono', monospace;
}
`

const Title = styled.h3`
font-size: clamp(1.15rem, 1em + 0.4vw, 1.6rem);
color: ${props => props.textAccent};
${Box}:hover &{
    color: #1A1033;
}
`

const Description = styled.p`
font-size: clamp(0.92rem, 0.8em + 0.25vw, 1.1rem);
font-family: 'Karla',sans-serif;
font-weight: 500;
line-height: 1.4;
`
const Tags = styled.ul`
border-top: 2px solid ${props =>props.theme.body};
padding-top: 0.5rem;
display:flex;
flex-wrap:wrap;
list-style: none;
${Box}:hover &{
border-top: 2px solid ${props =>props.theme.text};
}
`
const Tag = styled.li`
margin-right:1rem;
color: ${props => props.textAccent};
${Box}:hover &{
    color: #1A1033;
}
font-size:calc(0.8em + 0.3vw);
`

const Footer = styled.footer`
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: space-between;
gap: 0.6rem;
`

const Link = styled(NavLink)`
background-color: ${props =>props.accent};
color: ${props => props.ink};
font-weight: 700;
white-space: nowrap;
text-decoration: none;
padding:0.5rem 1.2rem;
border-radius: 0 0 0 50px;
font-size: clamp(0.95rem, 0.9em + 0.25vw, 1.15rem);

${Box}:hover &{
    background-color: #1A1033;
    color: #fff;
}
`

const Ext = styled.a`
font-weight: 700;
font-size: 0.9rem;
text-decoration: underline;
text-underline-offset: 3px;
color: ${props => props.textAccent};
${Box}:hover &{
    color: #1A1033;
}
`

const Git = styled.a`
color: inherit;
text-decoration: none;
${Box}:hover &{
    &>*{
        fill:#1A1033;
    }
}

`

// Framer motion configuration
const Item = {
    hidden:{
        scale:0
    },
    show:{
        scale:1,
        transition: {
            type: 'spring',
            duration: 0.5
        }
    }
}

const Card = (props) => {

    const {id, slug, name, summary, tags, demo, github, img, placeholder, kind} = props.data;

    const accent = ACCENTS[(id - 1) % ACCENTS.length];
    const textAccent = TEXT_ACCENTS[(id - 1) % ACCENTS.length];
    const ink = INKS[(id - 1) % ACCENTS.length];

    return (
        <Box key={id} variants={Item} accent={accent} aria-labelledby={`work-${slug}`}>
            <Thumb accent={accent}>
                {img ? <img src={img} alt={`Screenshot of ${name}`} loading="lazy" decoding="async" width="900" height="560" /> : <div className="ph" aria-hidden="true">{placeholder}</div>}
                {kind ? <span className="kind">{kind}</span> : null}
            </Thumb>
            <Title id={`work-${slug}`} textAccent={textAccent}>{name}</Title>
            <Description>{summary}</Description>
            <Tags aria-label="Technologies">
                {tags.map(t => {
                    return <Tag key={t} textAccent={textAccent}>#{t}</Tag>
                })}
            </Tags>
            <Footer>
                <Link to={`/work/${slug}`} accent={accent} ink={ink} aria-label={`Read the ${name} case study`}>
                    Case study
                </Link>
                {demo ? (
                    <Ext href={demo} target="_blank" rel="noreferrer" textAccent={textAccent} aria-label={`Open the ${name} live demo (new tab)`}>
                        Live demo
                    </Ext>
                ) : null}
                {github ? (
                    <Git href={github} target="_blank" rel="noreferrer" aria-label={`${name} source code on GitHub (new tab)`}>
                        <Github width={30} height={30} />
                    </Git>
                ) : null}
            </Footer>
        </Box>
    )
}

export default Card
