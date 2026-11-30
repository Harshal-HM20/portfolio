import{D as e,_ as t,a as n,b as r,h as i,l as a,m as o,s,u as c,v as l}from"./index-CXu2zjob.js";import{t as u}from"./BackButton-oMPMJMzT.js";import{t as d}from"./ParticleComponent-DkQe3pL0.js";import{t as f}from"./BigTitlte-BqNz-0FI.js";e();var p=i(),m=r.div`
background:
  radial-gradient(circle at 10% 15%, rgba(255,122,26,0.28), transparent 38%),
  radial-gradient(circle at 90% 85%, rgba(123,77,255,0.25), transparent 42%),
  linear-gradient(135deg, #FFF8F1, #F3ECFF);
width: 100%;
min-height: 100vh;
box-sizing: border-box;
padding: 6rem 0 5rem;
position: relative;
overflow: hidden;
display: flex;
justify-content: space-evenly;
align-items: center;

@media (max-width: 899px){
    flex-direction: column;
    padding: 6rem 0 calc(8rem + var(--safe-bottom));
    gap: 1.5rem;
}
`,h=r.div`
border: 2px solid transparent;
color: ${e=>e.theme.text};
background:
  linear-gradient(#FFFDFB, #FFFDFB) padding-box,
  linear-gradient(135deg, #FF7A1A, #7B4DFF, #1FD1B0) border-box;
box-shadow: 0 10px 30px rgba(123,77,255,0.15);
transition: all .25s ease;
padding: 2rem;
box-sizing: border-box;
width: clamp(300px, 34vw, 480px);
min-height: 60vh;
z-index:3;
line-height: 1.5;
cursor: pointer;

font-family: 'Ubuntu Mono',monospace;
display: flex;
flex-direction: column;
justify-content: space-between;

@media (max-width: 899px){
    width: 84vw;
    min-height: 0;
    padding: 1.2rem;
}

&:hover{
    color: #fff;
    background:
      linear-gradient(135deg, #7B4DFF, #3A1FA8) padding-box,
      linear-gradient(135deg, #FF7A1A, #FFC83D) border-box;
    transform: translateY(-4px);
    box-shadow: 0 18px 40px rgba(123,77,255,0.35);
}
`,g=r.h2`
display: flex;
justify-content: center;
align-items: center;
font-size: calc(1em + 1vw);

&>*:first-child{
    fill: #FF7A1A;
}
${h}:hover &{
    &>*:first-child{
        fill:#FFC83D;
    }
}

&>*:first-child{
margin-right: 1rem;
}
`,_=r.div`
color: ${e=>e.theme.text};
font-size: clamp(0.95rem, 0.55em + 0.55vw, 1.2rem);
padding: 0.5rem 0;

@media (max-width: 899px){
    font-size: 0.95rem;
}


${h}:hover &{
   
        color:#fff;
    
}

strong{
    color: #6A3DE8;
    margin-bottom: 1rem;
    text-transform: uppercase;
}
${h}:hover & strong{
    color: #FFC83D;
}
ul,p{
    margin-left: 2rem;
}
`,v=()=>(0,p.jsx)(l,{theme:t,children:(0,p.jsxs)(m,{children:[(0,p.jsx)(o,{theme:`light`}),(0,p.jsx)(n,{theme:`light`}),(0,p.jsx)(s,{}),(0,p.jsx)(u,{}),(0,p.jsx)(d,{theme:`light`}),(0,p.jsxs)(h,{children:[(0,p.jsxs)(g,{children:[(0,p.jsx)(c,{width:40,height:40}),` Full-Stack Developer`]}),(0,p.jsx)(_,{children:`I build web apps end to end, from the React front end to Node.js, Express and PHP back ends.`}),(0,p.jsxs)(_,{children:[(0,p.jsx)(`strong`,{children:`Skills`}),(0,p.jsx)(`p`,{children:`HTML, CSS, JavaScript, Bootstrap, React, Node.js, Express.js, PHP, CodeIgniter, C, C++, Python.`})]}),(0,p.jsxs)(_,{children:[(0,p.jsx)(`strong`,{children:`Tools`}),(0,p.jsx)(`p`,{children:`phpMyAdmin, XAMPP, WordPress.`})]})]}),(0,p.jsxs)(h,{children:[(0,p.jsxs)(g,{children:[(0,p.jsx)(a,{width:40,height:40}),` Data & CMS`]}),(0,p.jsx)(_,{children:`I store, manage and report on data, and I build on WordPress.`}),(0,p.jsxs)(_,{children:[(0,p.jsx)(`strong`,{children:`Databases`}),(0,p.jsx)(`p`,{children:`MySQL, PostgreSQL, SQLite.`})]}),(0,p.jsxs)(_,{children:[(0,p.jsx)(`strong`,{children:`Also`}),(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:`WordPress plugins`}),(0,p.jsx)(`li`,{children:`Power BI dashboards`}),(0,p.jsx)(`li`,{children:`OOP & debugging`})]})]})]}),(0,p.jsx)(f,{text:`SKILLS`,top:`80%`,right:`30%`})]})});export{v as default};