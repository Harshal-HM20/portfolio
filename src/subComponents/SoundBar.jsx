import React, { useRef, useState } from 'react'
import styled, { keyframes } from 'styled-components'

import music from "../assets/audio/u-said-it-v13-1167.mp3"

const Box = styled.div`
display:flex;
cursor:pointer;
position:fixed;
left:calc(8rem + var(--safe-left));
top:calc(3rem + var(--safe-top));
z-index:10;

@media (max-width: 599px){
    left: calc(6.4rem + var(--safe-left));
    top: calc(2.4rem + var(--safe-top));
}

&>*:nth-child(1){
    animation-delay: 0.2s;
}
&>*:nth-child(2){
    animation-delay: 0.3s;
}
&>*:nth-child(3){
    animation-delay: 0.4s;
}
&>*:nth-child(4){
    animation-delay: 0.5s;
}
&>*:nth-child(5){
    animation-delay: 0.8s;
}
`

const play = keyframes`
0%{
    transform:scaleY(1);
}
50%{
    transform:scaleY(2);
}
100%{
    transform:scaleY(1);
}
`
const Label = styled.span`
align-self: center;
margin-left: 0.6rem;
font-family: 'Ubuntu Mono', monospace;
font-size: 0.8rem;
font-weight: 700;
background: rgba(252, 246, 244, 0.92);
color: #1A1033;
padding: 1px 8px;
border-radius: 999px;
white-space: nowrap;

@media (max-width: 899px){
    display: none;
}
`

const Line = styled.span`
background: linear-gradient(#FF7A1A, #7B4DFF);
border: 1px solid ${props => props.theme.body};

animation:${play} 1s ease infinite;
animation-play-state: ${props => props.click ? "running" : "paused"};
height: 1rem;
width: 2px;
margin:0 0.1rem
`

const SoundBar = () => {

    const ref = useRef(null);
    const [click, setClick] = useState(false);

    const handleClick = () => {
        setClick(!click);

        if(!click){
            ref.current.play();
        }else{
            ref.current.pause();
        }
    }
    return (
        <Box onClick={() => handleClick()} role="button" tabIndex={0} aria-pressed={click} aria-label={click ? 'Turn background music off' : 'Turn background music on'} title={click ? 'Click to pause the music' : 'Click to play background music'} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } }}>
            <Line click={click}/>
            <Line click={click}/>
            <Line click={click}/>
            <Line click={click}/>
            <Line click={click}/>
            <Label>{click ? 'music on' : 'music off'}</Label>


            <audio src={music} ref={ref} loop preload="none" />
        </Box>
    )
}

export default SoundBar
