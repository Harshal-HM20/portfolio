import React from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Btn = styled.button`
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
`

// Goes back one step in the visitor's history; if the portfolio was opened
// directly on this page (nothing to go back to) it goes to the home page instead.
const hasHistory = () => {
  const idx = window.history.state && window.history.state.idx
  return typeof idx === 'number' ? idx > 0 : false
}

const BackButton = () => {
  const navigate = useNavigate()
  const back = hasHistory()
  return (
    <Btn
      type="button"
      onClick={() => (back ? navigate(-1) : navigate('/'))}
      aria-label={back ? 'Go back to the previous page' : 'Go to the home page'}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {back ? 'Back' : 'Home'}
    </Btn>
  )
}

export default BackButton
