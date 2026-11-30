import React from 'react'
import styled from 'styled-components'


const Text = styled.h1`
position: fixed;
top: ${props => props.top};
left: ${props => props.left};
right: ${props => props.right};
background: linear-gradient(90deg, rgba(255,122,26,0.32), rgba(123,77,255,0.32));
-webkit-background-clip: text;
background-clip: text;
color: transparent;
font-size: calc(5rem + 5vw);
z-index:0;
pointer-events: none;
max-width: 100vw;
overflow: hidden;
line-height: 1;

@media (max-width: 899px){
    font-size: calc(2.4rem + 7vw);
    left: 1rem;
    top: 5.5rem;
}

`


const BigTitlte = (props) => {
    return (
        <Text  top={props.top}  left={props.left}  right={props.right}>
            {props.text}
        </Text>
    )
}

export default BigTitlte
