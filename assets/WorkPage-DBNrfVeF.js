import{C as e,D as t,O as n,a as r,b as i,d as a,g as o,h as s,i as c,m as l,n as u,p as d,s as f,v as p,x as m}from"./index-CXu2zjob.js";import{t as h}from"./BackButton-oMPMJMzT.js";import{t as g}from"./BigTitlte-BqNz-0FI.js";var _=n(t(),1),v=s(),y=[`#FF7A1A`,`#7B4DFF`,`#1FD1B0`,`#FF4D8D`],b=[`#1A1033`,`#FFFFFF`,`#1A1033`,`#1A1033`],x=[`#B04304`,`#6A3DE8`,`#08705E`,`#B81C5C`],S=i(m.li)`
width: 16rem;
background-color: ${e=>e.theme.text};
color:${e=>e.theme.body};
padding: 1.5rem 2rem;
margin-right: 8rem;
box-sizing: content-box;

@media (max-width: 899px), (max-height: 700px){
    margin-right: 0;
    width: min(16rem, 70vw);
}
border-radius: 0 50px 0 50px;
display: flex;
flex-direction: column;
justify-content: space-between;
gap: 0.7rem;
border: 1px solid ${e=>e.theme.body};
border-top: 8px solid ${e=>e.accent};
box-shadow: 0 14px 34px ${e=>e.accent}33;
transition: all 0.2s ease;

&:hover{
background-color: ${e=>e.accent};
color:#1A1033;
border: 1px solid ${e=>e.accent};
border-top: 8px solid #1A1033;
transform: translateY(-6px);

}
`,C=i.div`
position: relative;
width: 100%;
aspect-ratio: 16 / 10;
border-radius: 12px;
overflow: hidden;
margin-bottom: 1rem;
background: linear-gradient(135deg, ${e=>e.accent}, #1A1033);
box-shadow: 0 6px 16px rgba(26,16,51,0.25);

img{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
}
.ph{
    display: grid;
    place-items: center;
    height: 100%;
    color: #fff;
    font-family: 'Karla', sans-serif;
    font-weight: 800;
    font-size: 2.6rem;
    letter-spacing: 0.06em;
}
.kind{
    position: absolute;
    top: 8px;
    left: 8px;
    padding: 2px 10px;
    border-radius: 999px;
    background: rgba(26,16,51,0.85);
    color: #fff;
    font-size: 0.72rem;
    font-family: 'Ubuntu Mono', monospace;
}
`,w=i.h3`
font-size: clamp(1.15rem, 1em + 0.4vw, 1.6rem);
color: ${e=>e.textAccent};
${S}:hover &{
    color: #1A1033;
}
`,T=i.p`
font-size: clamp(0.92rem, 0.8em + 0.25vw, 1.1rem);
font-family: 'Karla',sans-serif;
font-weight: 500;
line-height: 1.4;
`,E=i.ul`
border-top: 2px solid ${e=>e.theme.body};
padding-top: 0.5rem;
display:flex;
flex-wrap:wrap;
list-style: none;
${S}:hover &{
border-top: 2px solid ${e=>e.theme.text};
}
`,D=i.li`
margin-right:1rem;
color: ${e=>e.textAccent};
${S}:hover &{
    color: #1A1033;
}
font-size:calc(0.8em + 0.3vw);
`,O=i.footer`
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: space-between;
gap: 0.6rem;
`,k=i(e)`
background-color: ${e=>e.accent};
color: ${e=>e.ink};
font-weight: 700;
white-space: nowrap;
text-decoration: none;
padding:0.5rem 1.2rem;
border-radius: 0 0 0 50px;
font-size: clamp(0.95rem, 0.9em + 0.25vw, 1.15rem);

${S}:hover &{
    background-color: #1A1033;
    color: #fff;
}
`,A=i.a`
font-weight: 700;
font-size: 0.9rem;
text-decoration: underline;
text-underline-offset: 3px;
color: ${e=>e.textAccent};
${S}:hover &{
    color: #1A1033;
}
`,j=i.a`
color: inherit;
text-decoration: none;
${S}:hover &{
    &>*{
        fill:#1A1033;
    }
}

`,M={hidden:{scale:0},show:{scale:1,transition:{type:`spring`,duration:.5}}},N=e=>{let{id:t,slug:n,name:r,summary:i,tags:o,demo:s,github:c,img:l,placeholder:u,kind:d}=e.data,f=y[(t-1)%y.length],p=x[(t-1)%y.length],m=b[(t-1)%y.length];return(0,v.jsxs)(S,{variants:M,accent:f,"aria-labelledby":`work-${n}`,children:[(0,v.jsxs)(C,{accent:f,children:[l?(0,v.jsx)(`img`,{src:l,alt:`Screenshot of ${r}`,loading:`lazy`,decoding:`async`,width:`900`,height:`560`}):(0,v.jsx)(`div`,{className:`ph`,"aria-hidden":`true`,children:u}),d?(0,v.jsx)(`span`,{className:`kind`,children:d}):null]}),(0,v.jsx)(w,{id:`work-${n}`,textAccent:p,children:r}),(0,v.jsx)(T,{children:i}),(0,v.jsx)(E,{"aria-label":`Technologies`,children:o.map(e=>(0,v.jsxs)(D,{textAccent:p,children:[`#`,e]},e))}),(0,v.jsxs)(O,{children:[(0,v.jsx)(k,{to:`/work/${n}`,accent:f,ink:m,"aria-label":`Read the ${r} case study`,children:`Case study`}),s?(0,v.jsx)(A,{href:s,target:`_blank`,rel:`noreferrer`,textAccent:p,"aria-label":`Open the ${r} live demo (new tab)`,children:`Live demo`}):null,c?(0,v.jsx)(j,{href:c,target:`_blank`,rel:`noreferrer`,"aria-label":`${r} source code on GitHub (new tab)`,children:(0,v.jsx)(a,{width:30,height:30})}):null]})]},t)},P=i.div`
  background:
    radial-gradient(circle at 15% 12%, rgba(123, 77, 255, 0.35), transparent 30%),
    radial-gradient(circle at 85% 60%, rgba(255, 122, 26, 0.22), transparent 30%),
    radial-gradient(circle at 40% 95%, rgba(31, 209, 176, 0.2), transparent 30%),
    ${e=>e.theme.body};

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
`,F=i(m.ul)`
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
`,I=i.span`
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
`,L={hidden:{opacity:0},show:{opacity:1,transition:{staggerChildren:.5,duration:.5}}},R=()=>{let e=(0,_.useRef)(null),t=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let n=e.current,r=window.matchMedia(c.workStacked),i=()=>{r.matches?n.style.transform=``:(n.style.transform=`translateX(${-window.pageYOffset}px)`,t.current.style.transform=`rotate(`+-window.pageYOffset+`deg)`)};return i(),window.addEventListener(`scroll`,i,{passive:!0}),window.addEventListener(`resize`,i),()=>{window.removeEventListener(`scroll`,i),window.removeEventListener(`resize`,i)}},[]),(0,v.jsx)(p,{theme:o,children:(0,v.jsxs)(P,{children:[(0,v.jsx)(l,{theme:`dark`}),(0,v.jsx)(r,{theme:`dark`}),(0,v.jsx)(f,{}),(0,v.jsx)(h,{}),(0,v.jsx)(F,{ref:e,variants:L,initial:`hidden`,animate:`show`,children:u.map(e=>(0,v.jsx)(N,{data:e},e.id))}),(0,v.jsx)(I,{ref:t,children:(0,v.jsx)(d,{width:80,height:80,fill:o.text})}),(0,v.jsx)(g,{text:`WORK`,top:`10%`,right:`20%`})]})})};export{R as default};