import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import img from "../assets/Images/patrick-tomasso-Oaqk7qqNh_c-unsplash.jpg"
import LogoComponent from '../subComponents/LogoComponent'
import SocialIcons  from '../subComponents/SocialIcons'
import PowerButton  from '../subComponents/PowerButton'
import BackButton from '../subComponents/BackButton'

import {Experience} from '../data/ExperienceData';
import ExperienceComponent from './ExperienceComponent'
import AnchorComponent from '../subComponents/Anchor'
import BigTitle from "../subComponents/BigTitlte"
import { motion } from 'framer-motion'


const MainContainer = styled(motion.div)`
background-image: url(${img});
background-size: cover;
background-repeat: no-repeat;
background-attachment: fixed;
background-position: center;

@media (max-width: 899px){
    background-attachment: scroll;
}
`
const Container = styled.div`
background: linear-gradient(135deg, rgba(255,248,241,0.88), rgba(240,232,255,0.88) 60%, rgba(224,255,248,0.86));
width: 100%;
height:auto;
box-sizing: border-box;
overflow: hidden;

position: relative;
padding-bottom: calc(7rem + var(--safe-bottom));
`

const Center = styled.div`
display: flex;
justify-content: center;
align-items: center;
padding-top: 10rem;

@media (max-width: 899px){
    padding-top: 7rem;
}
`

const Grid = styled.div`
display: grid;
grid-template-columns: repeat(2, minmax(calc(10rem + 15vw), 1fr));
grid-gap: calc(1rem + 2vw);

@media (max-width: 899px){
    grid-template-columns: 1fr;
}
`

// Framer-motion config
const container = {

    hidden: {opacity:0},
    show: {
      opacity:1,
  
      transition:{
        staggerChildren: 0.5,
        duration: 0.5,
      }
    }
  
  }

const ExperiencePage = () => {

    const [numbers, setNumbers] = useState(0);

    useEffect(() => {
        let num = (window.innerHeight - 70)/30;
        setNumbers(parseInt(num));
    }, [])


    return (
        <MainContainer
        variants={container}
        initial='hidden'
        animate='show'
        exit={{
            opacity:0, transition:{duration: 0.5}
        }}
        >
            <Container>
                <LogoComponent />
                <PowerButton />
                <BackButton />
                <SocialIcons />
                <AnchorComponent number={numbers}/>
<Center>
<Grid>

{
    Experience.map(item => {
        return <ExperienceComponent key={item.id} item={item} />
    })
}
</Grid>

</Center>
<BigTitle text="EXPERIENCE" top="5rem" left="5rem" />
            </Container>
        </MainContainer>
    )
}

export default ExperiencePage
