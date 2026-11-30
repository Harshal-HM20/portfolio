import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import styled, { ThemeProvider } from "styled-components";
import { DarkTheme } from "./Themes";

import LogoComponent from "../subComponents/LogoComponent";
import PowerButton from "../subComponents/PowerButton";
import BackButton from "../subComponents/BackButton";
import ParticleComponent from "../subComponents/ParticleComponent";
import ArchDiagram from "../subComponents/ArchDiagram";
import { Work, findProject } from "../data/WorkData";

const Page = styled.div`
  background:
    radial-gradient(circle at 12% 10%, rgba(123, 77, 255, 0.35), transparent 38%),
    radial-gradient(circle at 90% 60%, rgba(255, 122, 26, 0.2), transparent 40%),
    ${(props) => props.theme.body};
  color: ${(props) => props.theme.text};
  min-height: 100vh;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  padding: 7.5rem 1.2rem calc(7rem + var(--safe-bottom));
  font-family: "Karla", sans-serif;

  @media (max-width: 599px) {
    > div[aria-hidden="true"],
    > button {
      position: absolute;
    }
  }
`;

const Column = styled.article`
  position: relative;
  z-index: 3;
  width: min(940px, 100%);
  margin: 0 auto;
`;

const Kind = styled.span`
  display: inline-block;
  padding: 0.15rem 0.8rem;
  border-radius: 999px;
  font-family: "Ubuntu Mono", monospace;
  font-size: 0.85rem;
  color: #1a1033;
  background: linear-gradient(90deg, #ffc83d, #ff7a1a);
`;

const H1 = styled.h1`
  display: block;
  margin: 0.8rem 0 0.4rem;
  font-size: clamp(2rem, 6vw, 3.4rem);
  line-height: 1.05;
  background: linear-gradient(90deg, #ffc83d, #ff7a1a 55%, #ff4d8d);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const Role = styled.p`
  font-size: 1.15rem;
  opacity: 0.92;
  max-width: 44rem;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin: 1.2rem 0 1.6rem;

  a {
    padding: 0.55rem 1.3rem;
    border-radius: 999px;
    font-weight: 700;
    text-decoration: none;
    color: #1a1033;
    background: linear-gradient(90deg, #ff7a1a, #ff4d8d);
  }
  a.ghost {
    background: transparent;
    border: 2px solid #1fd1b0;
    color: #1fd1b0;
  }
  a:hover {
    box-shadow: 0 8px 22px rgba(255, 122, 26, 0.4);
  }
`;

const Shot = styled.figure`
  margin: 0 0 2rem;
  border: 1px solid rgba(252, 246, 244, 0.25);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  background: #fff;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;
  min-width: 0;

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.section`
  border: 2px solid transparent;
  border-image: linear-gradient(135deg, #ff7a1a, #7b4dff 55%, #1fd1b0) 1;
  background: rgba(11, 8, 32, 0.6);
  padding: 1.2rem 1.4rem;
  box-sizing: border-box;
  min-width: 0;
  ${(props) => (props.wide ? "grid-column: 1 / -1;" : "")}

  h2 {
    display: block;
    font-size: 1.15rem;
    margin-bottom: 0.6rem;
    color: #ffc83d;
  }
  p,
  li {
    line-height: 1.55;
  }
  ul {
    padding-left: 1.1rem;
    display: grid;
    gap: 0.45rem;
  }
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.8rem;
  margin: 0;

  div {
    background: rgba(252, 246, 244, 0.07);
    border-radius: 10px;
    padding: 0.7rem 0.9rem;
  }
  dt {
    font-family: "Ubuntu Mono", monospace;
    font-size: 0.8rem;
    opacity: 0.8;
  }
  dd {
    margin: 0.15rem 0 0;
    font-size: 1.35rem;
    font-weight: 800;
    color: #1fd1b0;
  }
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0 !important;

  li {
    padding: 0.2rem 0.8rem;
    border-radius: 999px;
    border: 1px solid #1fd1b0;
    color: #1fd1b0;
    font-family: "Ubuntu Mono", monospace;
    font-size: 0.9rem;
  }
`;

const Code = styled.pre`
  margin: 0;
  padding: 1rem;
  border-radius: 10px;
  background: #07051a;
  color: #e9e4ff;
  font-family: "Ubuntu Mono", monospace;
  font-size: 0.85rem;
  line-height: 1.5;
  overflow-x: auto;
  max-width: 100%;
  box-sizing: border-box;
  tab-size: 2;
`;

const Note = styled.p`
  margin-top: 0.8rem;
  font-size: 0.95rem;
  opacity: 0.85;
`;

const Demo = styled.div`
  position: relative;
  height: min(70vh, 520px);
  border-radius: 10px;
  overflow: hidden;
  background: #111;
  display: grid;
  place-items: center;

  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    background: #fff;
  }
  button {
    padding: 0.6rem 1.4rem;
    border: 0;
    border-radius: 999px;
    font: inherit;
    font-weight: 700;
    color: #1a1033;
    cursor: pointer;
    background: linear-gradient(90deg, #ff7a1a, #ff4d8d);
  }
`;

const Pager = styled.nav`
  position: relative;
  z-index: 3;
  width: min(940px, 100%);
  margin: 2.5rem auto 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.8rem;

  a {
    padding: 0.6rem 1.1rem;
    border: 2px solid #7b4dff;
    border-radius: 999px;
    color: #fcf6f4;
    text-decoration: none;
    font-weight: 700;
  }
  a:hover {
    border-color: #ff7a1a;
    color: #ff7a1a;
  }
`;

const CaseStudyPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  const [demoOn, setDemoOn] = useState(false);

  if (!project) return <Navigate to="/work" replace />;

  const i = Work.findIndex((w) => w.slug === slug);
  const prev = Work[(i - 1 + Work.length) % Work.length];
  const next = Work[(i + 1) % Work.length];
  const p = project;

  return (
    <ThemeProvider theme={DarkTheme}>
      <Page>
        <LogoComponent theme="dark" />
        <PowerButton />
        <BackButton />
        <ParticleComponent theme="dark" />

        <Column>
          <Kind>{p.kind} project</Kind>
          <H1>{p.name}</H1>
          <Role>
            <strong>Role:</strong> {p.role}
            {p.period ? ` · ${p.period}` : ""}
          </Role>

          <Actions>
            {p.demo ? (
              <a href={p.demo} target="_blank" rel="noreferrer">
                Open live demo
              </a>
            ) : null}
            {p.github ? (
              <a className="ghost" href={p.github} target="_blank" rel="noreferrer">
                View source on GitHub
              </a>
            ) : null}
          </Actions>

          {p.img ? (
            <Shot>
              <img src={p.img} alt={p.imgAlt || `${p.name} screenshot`} />
            </Shot>
          ) : null}

          <Grid>
            <Card>
              <h2>The problem</h2>
              <p>{p.problem}</p>
            </Card>
            <Card>
              <h2>What I built</h2>
              <ul>
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Card>

            {p.challenges && p.challenges.length ? (
              <Card>
                <h2>Challenge</h2>
                <ul>
                  {p.challenges.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Card>
            ) : null}

            <Card>
              <h2>Technologies</h2>
              <Tags>
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </Tags>
            </Card>

            {p.results && p.results.length ? (
              <Card wide>
                <h2>Results</h2>
                <Facts>
                  {p.results.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </Facts>
              </Card>
            ) : null}

            {p.facts && p.facts.length ? (
              <Card wide>
                <h2>At a glance</h2>
                <Facts>
                  {p.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd style={f.value.length > 18 ? { fontSize: "1rem" } : undefined}>{f.value}</dd>
                    </div>
                  ))}
                </Facts>
              </Card>
            ) : null}

            {p.diagram === "crm" ? (
              <Card wide>
                <h2>Architecture</h2>
                <ArchDiagram />
                <Note>Simplified from the stack I work with on this project; internal details stay private.</Note>
              </Card>
            ) : null}

            {p.snippet ? (
              <Card wide>
                <h2>
                  Code: {p.snippet.title}
                </h2>
                <Code tabIndex={0} aria-label={`Source code from ${p.snippet.file}`}>
                  <code>{p.snippet.code}</code>
                </Code>
                <Note>
                  From <code>{p.snippet.file}</code> in the public repository.
                </Note>
              </Card>
            ) : null}

            {p.demo ? (
              <Card wide>
                <h2>Try it here</h2>
                <Demo>
                  {demoOn ? (
                    <iframe title={`${p.name} live demo`} src={p.demo} loading="lazy" />
                  ) : (
                    <button type="button" onClick={() => setDemoOn(true)}>
                      Load the live demo
                    </button>
                  )}
                </Demo>
              </Card>
            ) : null}

            {p.private ? (
              <Card wide>
                <h2>About access</h2>
                <p>{p.private}</p>
              </Card>
            ) : null}
          </Grid>
        </Column>

        <Pager aria-label="More projects">
          <Link to={`/work/${prev.slug}`}>← {prev.name}</Link>
          <Link to="/work">All projects</Link>
          <Link to={`/work/${next.slug}`}>{next.name} →</Link>
        </Pager>
      </Page>
    </ThemeProvider>
  );
};

export default CaseStudyPage;
