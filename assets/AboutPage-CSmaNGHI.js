import{D as e,O as t,a as n,b as r,g as i,h as a,m as o,n as s,o as c,s as l,v as u,y as d}from"./index-BUZiNShf.js";import{t as f}from"./BackButton-BeBb-nCl.js";import{t as p}from"./ParticleComponent-D2otvltv.js";import{t as m}from"./BigTitlte-Clf69-UT.js";var h=t(e(),1),g=new URL(`spaceman-BQJg60RI.png`,import.meta.url).href,_=a(),v=r.section`
  position: relative;
  z-index: 3;
  margin-top: 1.4rem;
  margin-left: calc(5rem + 5vw);
  width: min(50vw, 780px);
  box-sizing: border-box;
  color: ${e=>e.theme.text};
  font-family: 'Ubuntu Mono', monospace;

  h2 {
    display: block;
    font-size: 1rem;
    color: #ffc83d;
    margin-bottom: 0.7rem;
  }
  ul {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
  li {
    padding: 0.35rem 0.9rem;
    border-radius: 12px;
    background: rgba(252, 246, 244, 0.08);
    border: 1px solid rgba(252, 246, 244, 0.2);
    font-size: 0.9rem;
    line-height: 1.35;
  }
  li b {
    color: #1fd1b0;
  }
  .open {
    background: #1fd1b0;
    color: #0b0820;
    font-weight: 700;
    border-color: #1fd1b0;
  }

  @media (max-width: 899px) {
    width: 88vw;
    margin: 1.2rem auto 0;
  }
`,y=`gh-stats-v1`;function b(e){let[t,n]=(0,h.useState)(null);return(0,h.useEffect)(()=>{let t=!0;try{let e=JSON.parse(sessionStorage.getItem(y)||`null`);if(e){n(e);return}}catch{}return(async()=>{try{let[r,i]=await Promise.all([fetch(`https://api.github.com/users/${e}`),fetch(`https://api.github.com/users/${e}/repos?sort=pushed&per_page=1`)]);if(!r.ok)return;let a=await r.json(),o=i.ok?await i.json():[],s={repos:a.public_repos,lastPush:o[0]&&o[0].pushed_at};try{sessionStorage.setItem(y,JSON.stringify(s))}catch{}t&&n(s)}catch{}})(),()=>{t=!1}},[e]),t}var x=e=>new Date(e).toLocaleDateString(`en-GB`,{month:`short`,year:`numeric`});function S(){let e=b(c.githubUser),t=e=>s.filter(t=>t.kind===e).length;return(0,_.jsxs)(v,{"aria-label":`Highlights`,children:[(0,_.jsx)(`h2`,{children:`Highlights`}),(0,_.jsxs)(`ul`,{children:[c.availability?(0,_.jsx)(`li`,{className:`open`,children:c.availability}):null,(0,_.jsxs)(`li`,{children:[(0,_.jsx)(`b`,{children:`Now:`}),` `,c.status,` (since Dec 2025)`]}),(0,_.jsxs)(`li`,{children:[(0,_.jsxs)(`b`,{children:[s.length,` projects:`]}),` `,t(`In-house`),` in-house, `,t(`Client`),` client, `,t(`Personal`),` personal`]}),e?(0,_.jsxs)(`li`,{children:[(0,_.jsx)(`b`,{children:`GitHub:`}),` `,e.repos,` public repositories`,e.lastPush?`, last push ${x(e.lastPush)}`:``]}):null,(0,_.jsxs)(`li`,{children:[(0,_.jsx)(`b`,{children:`Education:`}),` B.Tech IT, CGPA 7.52 / 10`]}),c.achievements.map(e=>(0,_.jsx)(`li`,{children:e},e)),c.certifications.map(e=>(0,_.jsxs)(`li`,{children:[(0,_.jsx)(`b`,{children:`Certified:`}),` `,e.name,e.issuer?`, ${e.issuer}`:``,e.year?` (${e.year})`:``]},e.name))]})]})}var C=r.div`
background:
  radial-gradient(circle at 12% 18%, rgba(123,77,255,0.35), transparent 40%),
  radial-gradient(circle at 88% 85%, rgba(255,122,26,0.22), transparent 42%),
  ${e=>e.theme.body};
width: 100%;
min-height: 100vh;
box-sizing: border-box;
padding: 10rem 0 7rem;
position: relative;
overflow: hidden;

@media (max-width: 899px){
    padding: 8rem 0 calc(6.5rem + var(--safe-bottom));
    display: flex;
    flex-direction: column;
    align-items: center;
}
`,w=d`
0% { transform: translateY(-10px) }
50% { transform: translateY(15px) translateX(15px) }
100% { transform: translateY(-10px) }

`,T=r.div`
position: absolute;
top: 10%;
right: 5%;
width: 20vw;
animation: ${w} 4s ease infinite;
@media (max-width: 899px){
    width: 34vw;
    top: 3rem;
    right: 3%;
    opacity: 0.55;
}
img{
    width: 100%;
    height: auto;
}
`,E=r.div`
  border: 2px solid transparent;
  border-image: linear-gradient(135deg, #FF7A1A, #7B4DFF 55%, #1FD1B0) 1;
  background: rgba(11,8,32,0.55);
  box-shadow: 0 0 40px rgba(123,77,255,0.25);
  color: ${e=>e.theme.text};
  padding: 2rem;
  width: min(50vw, 780px);
  min-height: 60vh;
  z-index: 3;
  line-height: 1.5;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: clamp(0.95rem, 0.55rem + 0.9vw, 1.35rem);

 backdrop-filter: blur(4px);
  box-sizing: border-box;
  position: relative;
  margin-left: calc(5rem + 5vw);

  @media (max-width: 899px) {
    width: 88vw;
    margin: 0 auto;
    min-height: 0;
    padding: 1.2rem;
    font-size: 0.95rem;
  }
  font-family: 'Ubuntu Mono', monospace;
  font-style: italic;
`,D=r.div`
  margin-top: 1.4rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-style: normal;
  font-size: 0.9em;

  strong {
    color: #FFC83D;
    margin-right: 0.3rem;
  }
  span {
    padding: 0.15rem 0.8rem;
    border-radius: 999px;
    border: 1px solid #1FD1B0;
    color: #1FD1B0;
  }
`,O=r.a`
  position: fixed;
  right: calc(1rem + 2vw + var(--safe-right));
  bottom: calc(1.5rem + var(--safe-bottom));
  z-index: 3;

  @media (max-width: 899px) {
    position: relative;
    right: auto;
    bottom: auto;
    margin: 1.5rem auto 0;
  }
  padding: 0.5rem 1.2rem;
  border: 2px solid #FF7A1A;
  background: #FF7A1A;
  color: #1A1033;
  font-weight: 700;
  text-decoration: none;
  font-family: 'Ubuntu Mono', monospace;
  transition: all .2s ease;

  &:hover {
    background: transparent;
    color: #FF7A1A;
    box-shadow: 0 0 18px rgba(255,122,26,0.45);
  }
`,k=()=>(0,_.jsx)(u,{theme:i,children:(0,_.jsxs)(C,{children:[(0,_.jsx)(o,{theme:`dark`}),(0,_.jsx)(n,{theme:`dark`}),(0,_.jsx)(l,{}),(0,_.jsx)(f,{}),(0,_.jsx)(p,{theme:`dark`}),(0,_.jsx)(T,{children:(0,_.jsx)(`img`,{src:g,alt:`spaceman`})}),(0,_.jsx)(E,{children:(0,_.jsxs)(`div`,{children:[`I'm a Junior Software Engineer building full-stack web apps with React, Node.js, Express.js and PHP, plus CodeIgniter, WordPress, MySQL and PostgreSQL.`,(0,_.jsx)(`br`,{}),` `,(0,_.jsx)(`br`,{}),`At Axiom TechGuru I've worked on in-house products like Axiom Sales CRM, Axiom Vault and Axiom Pulse, and on client work including the PhiaLab plugin and the MVAS landing page.`,(0,_.jsx)(`br`,{}),` `,(0,_.jsx)(`br`,{}),`I enjoy OOP, debugging and problem solving. Outside of code I like PC hardware.`,(0,_.jsxs)(D,{children:[(0,_.jsx)(`strong`,{children:`Currently learning:`}),c.learning.map(e=>(0,_.jsx)(`span`,{children:e},e))]})]})}),(0,_.jsx)(S,{}),(0,_.jsx)(O,{href:c.cv,download:!0,children:`Download CV`}),(0,_.jsx)(m,{text:`ABOUT`,top:`10%`,left:`5%`})]})});export{k as default};