import { motion } from "framer-motion";
import React from "react";
import styled from "styled-components";

const Box = styled.div`
  --accent: ${(props) => props.accent};
  width: calc(10rem + 15vw);
  min-height: 20rem;
  padding: 1rem 1.2rem;
  color: ${(props) => props.theme.text};
  border: 2px solid ${(props) => props.theme.text};
  border-left: 8px solid var(--accent);
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(4px);
  box-shadow: 0 10px 28px rgba(26, 16, 51, 0.12);
  z-index: 5;

  display: flex;
  flex-direction: column;

  &:hover {
    color: #fff;
    background: linear-gradient(145deg, #7B4DFF, #3A1FA8);
    border-color: #3A1FA8;
    border-left-color: var(--accent);
    transition: all 0.3s ease;
    transform: translateY(-4px);
  }

  @media (max-width: 899px) {
    width: 84vw;
    min-height: 0;
  }
`;

const Kind = styled.span`
  color: var(--accent);
  font-weight: 700;
  font-family: "Ubuntu Mono", monospace;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid currentColor;
`;

const Title = styled.h3`
  color: inherit;
  padding: 0.8rem 0 0.3rem;
  font-family: "Karla", sans-serif;
  font-weight: 700;
`;

const Org = styled.span`
  display: block;
  padding-bottom: 0.3rem;
`;

const Date = styled.span`
  display: block;
  color: var(--accent);
  font-weight: 700;
  font-family: "Ubuntu Mono", monospace;
  padding-bottom: 0.6rem;
  opacity: 0.8;
`;

const Points = styled.ul`
  padding-left: 1.1rem;
  font-size: 0.95rem;
  line-height: 1.45;
  & > li {
    margin-bottom: 0.3rem;
  }
`;

// Framer motion configuration
const Item = {
  hidden: { scale: 0 },
  show: { scale: 1, transition: { type: "spring", duration: 0.5 } },
};

const ExperienceComponent = ({ item }) => {
  const { kind, name, org, date, points } = item;
  return (
    <motion.div variants={Item}>
      <Box accent={kind === "Education" ? "#08705E" : "#B04304"}>
        <Kind>#{kind.toLowerCase()}</Kind>
        <Title>{name}</Title>
        <Org>{org}</Org>
        <Date>{date}</Date>
        <Points>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </Points>
      </Box>
    </motion.div>
  );
};

export default ExperienceComponent;
