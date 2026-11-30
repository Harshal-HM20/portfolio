import{D as e,O as t,a as n,b as r,c as i,f as a,h as o,m as s,s as c,x as l}from"./index-BUZiNShf.js";import{t as u}from"./BackButton-BeBb-nCl.js";import{t as d}from"./BigTitlte-Clf69-UT.js";var f=t(e(),1),p=new URL(`patrick-tomasso-Oaqk7qqNh_c-unsplash-qEvajFrh.jpg`,import.meta.url).href,m=[{id:1,kind:`Experience`,name:`Junior Software Engineer`,org:`Axiom TechGuru Pvt. Ltd., Nagpur`,date:`Dec 2025 – Present`,points:[`Develop full-stack features with React, Node.js, Express.js and PHP, backed by MySQL and PostgreSQL.`,`Build features for Axiom Sales CRM (React, Node.js, Express.js), an in-house sales platform.`,`Built Axiom Pulse, an in-house time-tracking app and Clockify alternative, independently with senior guidance.`,`Contribute to Axiom Vault, a PHP app for secure document and file sharing.`,`Built a custom WordPress survey plugin for PhiaLab's Energy Fit and developed the MVAS landing page, testing its API integrations.`,`Debug, review and improve code alongside senior developers.`]},{id:2,kind:`Experience`,name:`Software Engineering Intern`,org:`Axiom TechGuru Pvt. Ltd., Nagpur`,date:`Jun 2025 – Dec 2025`,points:[`Delivered practical full-stack tasks with PHP, CodeIgniter, JavaScript, React, Node.js and WordPress.`,`Worked with MySQL and PostgreSQL, using phpMyAdmin and XAMPP for development.`,`Strengthened OOP, debugging and problem-solving skills under senior guidance.`,`Learned Power BI for data analysis, visualization and dashboard reporting.`]},{id:3,kind:`Experience`,name:`Web Technology Intern`,org:`IT-NetworkZ Infosystems Pvt. Ltd., Nagpur`,date:`Mar 2022 – Apr 2022`,points:[`Implemented web pages, server-side logic and database connectivity during a focused internship.`]},{id:4,kind:`Education`,name:`B.Tech, Information Technology`,org:`Priyadarshini College of Engineering, Nagpur`,date:`2021 – 2024`,points:[`CGPA 7.52 / 10`]},{id:5,kind:`Education`,name:`Diploma, Computer Engineering`,org:`G H Raisoni Polytechnic, Nagpur`,date:`2018 – 2021`,points:[`Aggregate 86.91%`]},{id:6,kind:`Education`,name:`SSC (10th)`,org:`Super Star English High School, Nagpur`,date:`2018`,points:[`Percentage 65.60%`]}],h=o(),g=r.div`
  --accent: ${e=>e.accent};
  width: calc(10rem + 15vw);
  min-height: 20rem;
  padding: 1rem 1.2rem;
  color: ${e=>e.theme.text};
  border: 2px solid ${e=>e.theme.text};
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
`,_=r.span`
  color: var(--accent);
  font-weight: 700;
  font-family: "Ubuntu Mono", monospace;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid currentColor;
`,v=r.h3`
  color: inherit;
  padding: 0.8rem 0 0.3rem;
  font-family: "Karla", sans-serif;
  font-weight: 700;
`,y=r.span`
  display: block;
  padding-bottom: 0.3rem;
`,b=r.span`
  display: block;
  color: var(--accent);
  font-weight: 700;
  font-family: "Ubuntu Mono", monospace;
  padding-bottom: 0.6rem;
  opacity: 0.8;
`,x=r.ul`
  padding-left: 1.1rem;
  font-size: 0.95rem;
  line-height: 1.45;
  & > li {
    margin-bottom: 0.3rem;
  }
`,S={hidden:{scale:0},show:{scale:1,transition:{type:`spring`,duration:.5}}},C=({item:e})=>{let{kind:t,name:n,org:r,date:i,points:a}=e;return(0,h.jsx)(l.div,{variants:S,children:(0,h.jsxs)(g,{accent:t===`Education`?`#08705E`:`#B04304`,children:[(0,h.jsxs)(_,{children:[`#`,t.toLowerCase()]}),(0,h.jsx)(v,{children:n}),(0,h.jsx)(y,{children:r}),(0,h.jsx)(b,{children:i}),(0,h.jsx)(x,{children:a.map(e=>(0,h.jsx)(`li`,{children:e},e))})]})})},w=r.div`
position: relative;
`,T=r.div`
position: fixed;
top: 0;
right: 2rem;
display: flex;
justify-content: center;
align-items: center;
flex-direction: column;
transform: translateY(-100%);

.chain{
transform: rotate(135deg);

}

`,E=r.div`
position: absolute;
top:0;
right: 2rem;
`,D=e=>{let t=(0,f.useRef)(null),n=(0,f.useRef)(null);return(0,f.useEffect)(()=>{let e=()=>{let e=window.pageYOffset,r=window.innerHeight,i=document.body.offsetHeight,a=Math.max(i-(e+r))*100/(i-r);t.current.style.transform=`translateY(${-a}%)`,window.pageYOffset>5?n.current.style.display=`none`:n.current.style.display=`block`};return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[]),(0,h.jsxs)(w,{children:[(0,h.jsx)(E,{ref:n,className:`hidden`,children:(0,h.jsx)(i,{width:70,height:70,fill:`currentColor`})}),(0,h.jsxs)(T,{ref:t,children:[[...Array(e.number)].map((e,t)=>(0,h.jsx)(a,{width:25,height:25,fill:`currentColor`,className:`chain`},t)),(0,h.jsx)(i,{width:70,height:70,fill:`currentColor`})]})]})},O=r(l.div)`
background-image: url(${p});
background-size: cover;
background-repeat: no-repeat;
background-attachment: fixed;
background-position: center;

@media (max-width: 899px){
    background-attachment: scroll;
}
`,k=r.div`
background: linear-gradient(135deg, rgba(255,248,241,0.88), rgba(240,232,255,0.88) 60%, rgba(224,255,248,0.86));
width: 100%;
height:auto;
box-sizing: border-box;
overflow: hidden;

position: relative;
padding-bottom: calc(7rem + var(--safe-bottom));
`,A=r.div`
display: flex;
justify-content: center;
align-items: center;
padding-top: 10rem;

@media (max-width: 899px){
    padding-top: 7rem;
}
`,j=r.div`
display: grid;
grid-template-columns: repeat(2, minmax(calc(10rem + 15vw), 1fr));
grid-gap: calc(1rem + 2vw);

@media (max-width: 899px){
    grid-template-columns: 1fr;
}
`,M={hidden:{opacity:0},show:{opacity:1,transition:{staggerChildren:.5,duration:.5}}},N=()=>{let[e,t]=(0,f.useState)(0);return(0,f.useEffect)(()=>{let e=(window.innerHeight-70)/30;t(parseInt(e))},[]),(0,h.jsx)(O,{variants:M,initial:`hidden`,animate:`show`,exit:{opacity:0,transition:{duration:.5}},children:(0,h.jsxs)(k,{children:[(0,h.jsx)(s,{}),(0,h.jsx)(c,{}),(0,h.jsx)(u,{}),(0,h.jsx)(n,{}),(0,h.jsx)(D,{number:e}),(0,h.jsx)(A,{children:(0,h.jsx)(j,{children:m.map(e=>(0,h.jsx)(C,{item:e},e.id))})}),(0,h.jsx)(d,{text:`EXPERIENCE`,top:`5rem`,left:`5rem`})]})})};export{N as default};