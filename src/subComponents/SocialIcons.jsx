import { motion } from "framer-motion";
import React from "react";
import styled from "styled-components";
import { Github, LinkedIn, Mail } from "../components/AllSvgs";
import { DarkTheme } from "../components/Themes";
import { profile } from "../data/profile";

const Icons = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  position: fixed;
  bottom: 0;
  left: calc(2rem + var(--safe-left));

  z-index: 3;

  & > *:not(:last-child) {
    margin: 0.5rem 0;
  }

  a svg { transition: transform .2s ease; }
  a:hover svg { transform: scale(1.25); }
  a:hover svg path { fill: #FF7A1A; }
  a:hover svg rect, a:hover svg [stroke] { stroke: #FF7A1A; }

  /* short landscape screens: keep the column, drop the long line, lift it clear of the footer */
  @media (max-height: 560px) {
    bottom: calc(${(props) => (props.lift ? "3.4rem" : "0.8rem")} + var(--safe-bottom));
  }

  /* extremely short screens: a row in the bottom-left corner, clear of the side labels */
  @media (max-height: 380px) {
    flex-direction: row;
    gap: 0.9rem;
    left: calc(0.8rem + var(--safe-left));
    & > *:not(:last-child) {
      margin: 0;
    }
  }

  /* phones: a compact horizontal pill at the bottom, clear of page content */
  @media (max-width: 599px) and (min-height: 561px) {
    flex-direction: row;
    left: 50%;
    transform: translateX(-50%);
    bottom: calc(3.4rem + var(--safe-bottom));
    gap: 1.1rem;
    padding: 0.45rem 1.1rem;
    border-radius: 999px;
    backdrop-filter: blur(8px);
    background: ${(props) =>
      props.tone === "dark" ? "rgba(11,8,32,0.72)" : "rgba(252,246,244,0.8)"};
    box-shadow: 0 4px 14px rgba(26, 16, 51, 0.18);

    & > *:not(:last-child) {
      margin: 0;
    }
    & > span {
      display: none;
    }
  }
`;

const Line = styled(motion.span)`
  width: 2px;
  height: 8rem;
  background-color: ${(props) =>
    props.color === "dark" ? DarkTheme.text : DarkTheme.body};

  @media (max-width: 599px), (max-height: 560px) {
    display: none !important;
  }
`;

const items = [
  { Icon: Github, href: profile.github, label: "GitHub" },
  { Icon: LinkedIn, href: profile.linkedin, label: "LinkedIn" },
  { Icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

const SocialIcons = (props) => {
  const fill = props.theme === "dark" ? DarkTheme.text : DarkTheme.body;
  return (
    <Icons className="social-icons" tone={props.theme} lift={props.lift}>
      {items.map(({ Icon, href, label }, i) => (
        <motion.div
          key={label}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1, 1.5, 1] }}
          transition={{ type: "spring", duration: 1, delay: 1 + i * 0.2 }}
        >
          <a
            style={{ color: "inherit" }}
            target="_blank"
            rel="noreferrer"
            href={href}
            aria-label={label}
          >
            <Icon width={25} height={25} fill={fill} />
          </a>
        </motion.div>
      ))}

      <Line
        color={props.theme}
        initial={{ height: 0 }}
        animate={{ height: "8rem" }}
        transition={{ type: "spring", duration: 1, delay: 0.8 }}
      />
    </Icons>
  );
};

export default SocialIcons;
