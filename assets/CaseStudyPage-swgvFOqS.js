import{D as e,E as t,O as n,S as r,b as i,g as a,h as o,m as s,n as c,r as l,s as u,v as d,w as f}from"./index-CXu2zjob.js";import{t as p}from"./BackButton-oMPMJMzT.js";import{t as m}from"./ParticleComponent-DkQe3pL0.js";var h=n(e(),1),g=o(),_=({x:e,y:t,w:n=190,h:r=74,title:i,sub:a,c:o})=>(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`rect`,{x:e,y:t,width:n,height:r,rx:`14`,fill:`#fff`,stroke:o,strokeWidth:`3`}),(0,g.jsx)(`text`,{x:e+n/2,y:t+33,textAnchor:`middle`,fontFamily:`Karla, sans-serif`,fontWeight:`800`,fontSize:`19`,fill:`#1A1033`,children:i}),(0,g.jsx)(`text`,{x:e+n/2,y:t+56,textAnchor:`middle`,fontFamily:`Ubuntu Mono, monospace`,fontSize:`13`,fill:`#4a4560`,children:a})]}),v=({x1:e,x2:t,y:n,label:r})=>(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`line`,{x1:e,y1:n,x2:t-8,y2:n,stroke:`#7B4DFF`,strokeWidth:`3`,strokeLinecap:`round`}),(0,g.jsx)(`path`,{d:`M${t-14} ${n-7} L${t} ${n} L${t-14} ${n+7}`,fill:`none`,stroke:`#7B4DFF`,strokeWidth:`3`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,g.jsx)(`text`,{x:(e+t)/2,y:n-12,textAnchor:`middle`,fontFamily:`Ubuntu Mono, monospace`,fontSize:`12`,fill:`#cfc8f0`,children:r})]});function y(){return(0,g.jsxs)(`svg`,{viewBox:`0 0 760 150`,role:`img`,"aria-label":`Architecture: the React front end sends requests to the Node.js and Express.js API, which reads and writes the database.`,style:{width:`100%`,height:`auto`,display:`block`},children:[(0,g.jsx)(_,{x:10,y:38,title:`React front end`,sub:`sales workflows UI`,c:`#FF7A1A`}),(0,g.jsx)(v,{x1:200,x2:285,y:75,label:`requests`}),(0,g.jsx)(_,{x:285,y:38,title:`Express.js API`,sub:`Node.js back end`,c:`#7B4DFF`}),(0,g.jsx)(v,{x1:475,x2:560,y:75,label:`queries`}),(0,g.jsx)(_,{x:560,y:38,w:190,title:`Database`,sub:`private`,c:`#1FD1B0`})]})}var b=i.div`
  background:
    radial-gradient(circle at 12% 10%, rgba(123, 77, 255, 0.35), transparent 38%),
    radial-gradient(circle at 90% 60%, rgba(255, 122, 26, 0.2), transparent 40%),
    ${e=>e.theme.body};
  color: ${e=>e.theme.text};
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
`,x=i.article`
  position: relative;
  z-index: 3;
  width: min(940px, 100%);
  margin: 0 auto;
`,S=i.span`
  display: inline-block;
  padding: 0.15rem 0.8rem;
  border-radius: 999px;
  font-family: "Ubuntu Mono", monospace;
  font-size: 0.85rem;
  color: #1a1033;
  background: linear-gradient(90deg, #ffc83d, #ff7a1a);
`,C=i.h1`
  display: block;
  margin: 0.8rem 0 0.4rem;
  font-size: clamp(2rem, 6vw, 3.4rem);
  line-height: 1.05;
  background: linear-gradient(90deg, #ffc83d, #ff7a1a 55%, #ff4d8d);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`,w=i.p`
  font-size: 1.15rem;
  opacity: 0.92;
  max-width: 44rem;
`,T=i.div`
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
`,E=i.figure`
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
`,D=i.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;
  min-width: 0;

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
  }
`,O=i.section`
  border: 2px solid transparent;
  border-image: linear-gradient(135deg, #ff7a1a, #7b4dff 55%, #1fd1b0) 1;
  background: rgba(11, 8, 32, 0.6);
  padding: 1.2rem 1.4rem;
  box-sizing: border-box;
  min-width: 0;
  ${e=>e.wide?`grid-column: 1 / -1;`:``}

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
`,k=i.dl`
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
`,A=i.ul`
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
`,j=i.pre`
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
`,M=i.p`
  margin-top: 0.8rem;
  font-size: 0.95rem;
  opacity: 0.85;
`,N=i.div`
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
`,P=i.nav`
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
`,F=()=>{let{slug:e}=t(),n=l(e),[i,o]=(0,h.useState)(!1);if(!n)return(0,g.jsx)(f,{to:`/work`,replace:!0});let _=c.findIndex(t=>t.slug===e),v=c[(_-1+c.length)%c.length],F=c[(_+1)%c.length],I=n;return(0,g.jsx)(d,{theme:a,children:(0,g.jsxs)(b,{children:[(0,g.jsx)(s,{theme:`dark`}),(0,g.jsx)(u,{}),(0,g.jsx)(p,{}),(0,g.jsx)(m,{theme:`dark`}),(0,g.jsxs)(x,{children:[(0,g.jsxs)(S,{children:[I.kind,` project`]}),(0,g.jsx)(C,{children:I.name}),(0,g.jsxs)(w,{children:[(0,g.jsx)(`strong`,{children:`Role:`}),` `,I.role,I.period?` · ${I.period}`:``]}),(0,g.jsxs)(T,{children:[I.demo?(0,g.jsx)(`a`,{href:I.demo,target:`_blank`,rel:`noreferrer`,children:`Open live demo`}):null,I.github?(0,g.jsx)(`a`,{className:`ghost`,href:I.github,target:`_blank`,rel:`noreferrer`,children:`View source on GitHub`}):null]}),I.img?(0,g.jsx)(E,{children:(0,g.jsx)(`img`,{src:I.img,alt:I.imgAlt||`${I.name} screenshot`})}):null,(0,g.jsxs)(D,{children:[(0,g.jsxs)(O,{children:[(0,g.jsx)(`h2`,{children:`The problem`}),(0,g.jsx)(`p`,{children:I.problem})]}),(0,g.jsxs)(O,{children:[(0,g.jsx)(`h2`,{children:`What I built`}),(0,g.jsx)(`ul`,{children:I.built.map(e=>(0,g.jsx)(`li`,{children:e},e))})]}),I.challenges&&I.challenges.length?(0,g.jsxs)(O,{children:[(0,g.jsx)(`h2`,{children:`Challenge`}),(0,g.jsx)(`ul`,{children:I.challenges.map(e=>(0,g.jsx)(`li`,{children:e},e))})]}):null,(0,g.jsxs)(O,{children:[(0,g.jsx)(`h2`,{children:`Technologies`}),(0,g.jsx)(A,{children:I.stack.map(e=>(0,g.jsx)(`li`,{children:e},e))})]}),I.results&&I.results.length?(0,g.jsxs)(O,{wide:!0,children:[(0,g.jsx)(`h2`,{children:`Results`}),(0,g.jsx)(k,{children:I.results.map(e=>(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`dt`,{children:e.label}),(0,g.jsx)(`dd`,{children:e.value})]},e.label))})]}):null,I.facts&&I.facts.length?(0,g.jsxs)(O,{wide:!0,children:[(0,g.jsx)(`h2`,{children:`At a glance`}),(0,g.jsx)(k,{children:I.facts.map(e=>(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`dt`,{children:e.label}),(0,g.jsx)(`dd`,{style:e.value.length>18?{fontSize:`1rem`}:void 0,children:e.value})]},e.label))})]}):null,I.diagram===`crm`?(0,g.jsxs)(O,{wide:!0,children:[(0,g.jsx)(`h2`,{children:`Architecture`}),(0,g.jsx)(y,{}),(0,g.jsx)(M,{children:`Simplified from the stack I work with on this project; internal details stay private.`})]}):null,I.snippet?(0,g.jsxs)(O,{wide:!0,children:[(0,g.jsxs)(`h2`,{children:[`Code: `,I.snippet.title]}),(0,g.jsx)(j,{tabIndex:0,"aria-label":`Source code from ${I.snippet.file}`,children:(0,g.jsx)(`code`,{children:I.snippet.code})}),(0,g.jsxs)(M,{children:[`From `,(0,g.jsx)(`code`,{children:I.snippet.file}),` in the public repository.`]})]}):null,I.demo?(0,g.jsxs)(O,{wide:!0,children:[(0,g.jsx)(`h2`,{children:`Try it here`}),(0,g.jsx)(N,{children:i?(0,g.jsx)(`iframe`,{title:`${I.name} live demo`,src:I.demo,loading:`lazy`}):(0,g.jsx)(`button`,{type:`button`,onClick:()=>o(!0),children:`Load the live demo`})})]}):null,I.private?(0,g.jsxs)(O,{wide:!0,children:[(0,g.jsx)(`h2`,{children:`About access`}),(0,g.jsx)(`p`,{children:I.private})]}):null]})]}),(0,g.jsxs)(P,{"aria-label":`More projects`,children:[(0,g.jsxs)(r,{to:`/work/${v.slug}`,children:[`← `,v.name]}),(0,g.jsx)(r,{to:`/work`,children:`All projects`}),(0,g.jsxs)(r,{to:`/work/${F.slug}`,children:[F.name,` →`]})]})]})})};export{F as default};