import{D as e,O as t,a as n,b as r,g as i,h as a,m as o,o as s,s as c,v as l}from"./index-CXu2zjob.js";import{t as u}from"./BackButton-oMPMJMzT.js";import{t as d}from"./ParticleComponent-DkQe3pL0.js";import{t as f}from"./BigTitlte-BqNz-0FI.js";var p=t(e(),1),m=a(),h=`moedojpg`,g=r.div`
  background:
    radial-gradient(circle at 12% 18%, rgba(123, 77, 255, 0.35), transparent 40%),
    radial-gradient(circle at 88% 85%, rgba(255, 122, 26, 0.22), transparent 42%),
    ${e=>e.theme.body};
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rem 5vw 4rem;

  @media (max-width: 899px) {
    padding: 7rem 1.2rem calc(6rem + var(--safe-bottom));
    align-items: flex-start;
  }
`,_=r.div`
  position: relative;
  z-index: 3;
  width: min(1000px, 100%);
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 2.5rem;
  color: ${e=>e.theme.text};

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
  }
`,v=r.div`
  font-family: "Ubuntu Mono", monospace;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;

  h2 {
    font-family: "Karla", sans-serif;
    font-size: calc(1.4rem + 1vw);
    background: linear-gradient(90deg, #ffc83d, #ff7a1a 55%, #ff4d8d);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  p {
    line-height: 1.6;
    opacity: 0.9;
  }
  a {
    color: #1fd1b0;
    text-decoration: none;
    word-break: break-all;
  }
  a:hover {
    color: #ff7a1a;
  }
`,y=r.form`
  border: 2px solid transparent;
  border-image: linear-gradient(135deg, #ff7a1a, #7b4dff 55%, #1fd1b0) 1;
  background: rgba(11, 8, 32, 0.7);
  box-shadow: 0 0 40px rgba(123, 77, 255, 0.25);
  backdrop-filter: blur(6px);
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-family: "Ubuntu Mono", monospace;

  label {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.9rem;
    color: #ffc83d;
  }
  input,
  textarea {
    font: inherit;
    font-size: 1rem;
    color: ${e=>e.theme.text};
    background: rgba(252, 246, 244, 0.08);
    border: 1px solid rgba(252, 246, 244, 0.3);
    border-radius: 8px;
    padding: 0.7rem 0.8rem;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  textarea {
    min-height: 8rem;
    resize: vertical;
    scroll-margin-block: 6rem;

    @media (max-width: 599px) {
      min-height: 6rem;
    }
  }
  input {
    scroll-margin-block: 6rem;
  }
  input:focus,
  textarea:focus {
    border-color: #ff7a1a;
    box-shadow: 0 0 0 3px rgba(255, 122, 26, 0.3);
  }
  .hp {
    position: absolute;
    left: -9999px;
    height: 0;
    overflow: hidden;
  }
`,b=r.button`
  align-self: flex-start;
  padding: 0.7rem 1.8rem;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  color: #1a1033;
  background: linear-gradient(90deg, #ff7a1a, #ff4d8d);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(255, 122, 26, 0.45);
  }
  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`,x=r.p`
  margin: 0;
  font-size: 0.95rem;
  color: ${e=>e.error?`#ff8fa8`:`#1fd1b0`};
`,S=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),C=()=>{let[e,t]=(0,p.useState)({name:``,email:``,message:``,company:``}),[r,a]=(0,p.useState)({kind:`idle`,text:``});(0,p.useEffect)(()=>()=>document.documentElement.classList.remove(`typing`),[]);let C=e=>{document.documentElement.classList.add(`typing`);let t=e.target;setTimeout(()=>t.scrollIntoView({block:`center`,behavior:`smooth`}),350)},w=()=>document.documentElement.classList.remove(`typing`),T=e=>t(t=>({...t,[e.target.name]:e.target.value}));return(0,m.jsx)(l,{theme:i,children:(0,m.jsxs)(g,{children:[(0,m.jsx)(o,{theme:`dark`}),(0,m.jsx)(n,{theme:`dark`}),(0,m.jsx)(c,{}),(0,m.jsx)(u,{}),(0,m.jsx)(d,{theme:`dark`}),(0,m.jsxs)(_,{children:[(0,m.jsxs)(v,{children:[(0,m.jsx)(`h2`,{children:`Let's talk.`}),(0,m.jsx)(`p`,{children:`Have a project, a role or a question? Send a message and I'll get back to you.`}),(0,m.jsxs)(`p`,{children:[`Email: `,(0,m.jsx)(`a`,{href:`mailto:${s.email}`,children:s.email})]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`a`,{href:s.linkedin,target:`_blank`,rel:`noreferrer`,children:`LinkedIn`}),` · `,(0,m.jsx)(`a`,{href:s.github,target:`_blank`,rel:`noreferrer`,children:`GitHub`})]}),(0,m.jsx)(`p`,{children:`Based in Nagpur, India.`})]}),(0,m.jsxs)(y,{onSubmit:async n=>{if(n.preventDefault(),!e.company){if(!e.name.trim()||!S(e.email)||e.message.trim().length<5)a({kind:`error`,text:`Please enter your name, a valid email and a short message.`});else{a({kind:`sending`,text:`Sending...`});try{if(!(await fetch(`https://formspree.io/f/${h}`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({name:e.name,email:e.email,message:e.message,_subject:`Portfolio message from ${e.name}`})})).ok)throw Error(`bad response`);t({name:``,email:``,message:``,company:``}),a({kind:`sent`,text:`Thanks! Your message is on its way. I'll reply soon.`})}catch{a({kind:`error`,text:`Couldn't send that. Please email me directly at ${s.email}.`})}}}},onFocus:C,onBlur:w,noValidate:!0,children:[(0,m.jsxs)(`label`,{children:[`Your name`,(0,m.jsx)(`input`,{name:`name`,value:e.name,onChange:T,autoComplete:`name`,enterKeyHint:`next`,required:!0})]}),(0,m.jsxs)(`label`,{children:[`Your email`,(0,m.jsx)(`input`,{name:`email`,type:`email`,inputMode:`email`,value:e.email,onChange:T,autoComplete:`email`,enterKeyHint:`next`,required:!0})]}),(0,m.jsxs)(`label`,{children:[`Message`,(0,m.jsx)(`textarea`,{name:`message`,value:e.message,onChange:T,required:!0})]}),(0,m.jsxs)(`label`,{className:`hp`,"aria-hidden":`true`,children:[`Company`,(0,m.jsx)(`input`,{name:`company`,value:e.company,onChange:T,tabIndex:-1,autoComplete:`off`})]}),(0,m.jsx)(b,{type:`submit`,disabled:r.kind===`sending`,children:r.kind===`sending`?`Sending...`:`Send message`}),(0,m.jsx)(x,{error:r.kind===`error`,role:`status`,"aria-live":`polite`,children:r.text})]})]}),(0,m.jsx)(f,{text:`CONTACT`,top:`10%`,left:`5%`})]})})};export{C as default};