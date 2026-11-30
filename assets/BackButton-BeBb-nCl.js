import{D as e,T as t,b as n,h as r}from"./index-BUZiNShf.js";e();var i=r(),a=n.button`
position: fixed;
top: calc(2rem + var(--safe-top));
right: calc(1rem + 2vw + var(--safe-right));
z-index: 6;
display: inline-flex;
align-items: center;
gap: 0.4rem;
height: 2.5rem;
padding: 0 1rem 0 0.8rem;
border-radius: 999px;
border: 2px solid transparent;
background:
  linear-gradient(#FCF6F4, #FCF6F4) padding-box,
  linear-gradient(135deg, #FF7A1A, #7B4DFF) border-box;
color: #1A1033;
font-family: 'Karla', sans-serif;
font-weight: 700;
font-size: 0.95rem;
cursor: pointer;
transition: transform .2s ease, box-shadow .2s ease;

&:hover{
  transform: translateX(-2px);
  box-shadow: 0 6px 18px rgba(123, 77, 255, 0.4);
}
svg{ width: 1.1rem; height: 1.1rem; }

@media (max-width: 599px){
  top: calc(1.5rem + var(--safe-top));
  height: 2.3rem;
  padding: 0 0.8rem 0 0.6rem;
  font-size: 0.85rem;
}
`,o=()=>{let e=window.history.state&&window.history.state.idx;return typeof e==`number`&&e>0},s=()=>{let e=t(),n=o();return(0,i.jsxs)(a,{type:`button`,onClick:()=>e(n?-1:`/`),"aria-label":n?`Go back to the previous page`:`Go to the home page`,children:[(0,i.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M15 5l-7 7 7 7`})}),n?`Back`:`Home`]})};export{s as t};