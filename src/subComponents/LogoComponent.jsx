import React from 'react'
import styled from 'styled-components'
import { DarkTheme } from '../components/Themes'




const Logo = styled.div`
font-size: 2em;
font-weight: 700;
line-height: 1.2;
display: inline-block;
color: transparent;
background: ${props => props.color === 'dark' ? 'linear-gradient(90deg,#FFC83D,#FF7A1A,#FF4D8D)' : 'linear-gradient(90deg,#FF7A1A,#7B4DFF)'};
-webkit-background-clip: text;
background-clip: text;
font-family: 'Pacifico',cursive;

position: fixed;
left: calc(2rem + var(--safe-left));
top: calc(2rem + var(--safe-top));
z-index:3;
`

const LogoComponent = (props) => {
    return (
        <Logo color={props.theme} aria-hidden="true">
          HM
        </Logo>
    )
}

export default LogoComponent
