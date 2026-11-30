import React, { useEffect, useRef } from "react";
import styled, { ThemeProvider } from "styled-components";
import { DarkTheme } from "./Themes";
import { motion } from "framer-motion";
import { mq } from "../breakpoints";

import LogoComponent from "../subComponents/LogoComponent";
import SocialIcons from "../subComponents/SocialIcons";
import PowerButton from "../subComponents/PowerButton";
import BackButton from "../subComponents/BackButton";

import { Work } from "../data/WorkData";
import Card from "../subComponents/Card";
import { YinYang } from "./AllSvgs";
import BigTitlte from "../subComponents/BigTitlte";

const Box = styled.div`
  background:
    radial-gradient(circle at 15% 12%, rgba(123, 77, 255, 0.35), transparent 30%),
    radial-gradient(circle at 85% 60%, rgba(255, 122, 26, 0.22), transparent 30%),
    radial-gradient(circle at 40% 95%, rgba(31, 209, 176, 0.2), transparent 30%),
    ${(props) => props.theme.body};

  height: 400vh;
  position: relative;
  display: flex;
  align-items: center;

  @media (max-width: 899px), (max-height: 700px) {
    height: auto;
    min-height: 100vh;
    display: block;
    overflow: hidden;
  }
`;

const Main = styled(motion.ul)`
  position: fixed;
  top: 12rem;
  left: calc(10rem + 15vw);
  display: flex;
  align-items: stretch;

  color: white;

  @media (max-width: 899px), (max-height: 700px) {
    position: relative;
    top: auto;
    left: auto;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding: 8rem 0 calc(8rem + var(--safe-bottom));
    transform: none !important;
  }
`;
const Rotate = styled.span`
  display: block;
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  width: 80px;
  height: 80px;
  z-index: 1;

  @media (max-width: 899px), (max-height: 700px) {
    display: none;
  }
`;

// Framer-motion Configuration
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,

    transition: {
      staggerChildren: 0.5,
      duration: 0.5,
    },
  },
};

const WorkPage = () => {
  const ref = useRef(null);
  const yinyang = useRef(null);

  useEffect(() => {
    let element = ref.current;

    // On wide screens the cards slide sideways as you scroll down; on phones,
    // tablets and short screens they are a normal vertical list instead.
    const stacked = window.matchMedia(mq.workStacked);

    const rotate = () => {
      if (stacked.matches) {
        element.style.transform = "";
        return;
      }
      element.style.transform = `translateX(${-window.pageYOffset}px)`;
      yinyang.current.style.transform = "rotate(" + -window.pageYOffset + "deg)";
    };

    rotate();
    window.addEventListener("scroll", rotate, { passive: true });
    window.addEventListener("resize", rotate);
    return () => {
      window.removeEventListener("scroll", rotate);
      window.removeEventListener("resize", rotate);
    };
  }, []);

  return (
    <ThemeProvider theme={DarkTheme}>
      <Box>
        <LogoComponent theme="dark" />
        <SocialIcons theme="dark" />
        <PowerButton />
        <BackButton />

        <Main ref={ref} variants={container} initial="hidden" animate="show">
          {Work.map((d) => (
            <Card key={d.id} data={d} />
          ))}
        </Main>
        <Rotate ref={yinyang}>
          <YinYang width={80} height={80} fill={DarkTheme.text} />
        </Rotate>

        <BigTitlte text="WORK" top="10%" right="20%" />
      </Box>
    </ThemeProvider>
  );
};

export default WorkPage;
