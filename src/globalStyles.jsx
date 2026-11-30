import { createGlobalStyle } from "styled-components";




const GlobalStyle = createGlobalStyle`

*,*::before,*::after,h1,h2,h3,h4,h5,h6{
    margin: 0;
    padding: 0;
}
h1,h2,h3,h4,h5,h6{
    display: inline-block;
}


/* Notches and gesture bars: fixed controls stay inside the safe area */
:root{
    --safe-top: env(safe-area-inset-top, 0px);
    --safe-right: env(safe-area-inset-right, 0px);
    --safe-bottom: env(safe-area-inset-bottom, 0px);
    --safe-left: env(safe-area-inset-left, 0px);
}

html{
    -webkit-text-size-adjust: 100%;
    overflow-x: hidden;
}

*:focus-visible{
    outline: 3px solid #FF7A1A;
    outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce){
    *,*::before,*::after{
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}

.typing .social-icons{
    display: none !important;
}

.skip-link{
    position: fixed;
    left: 0.8rem;
    top: -4rem;
    z-index: 100;
    padding: 0.6rem 1rem;
    border: 0;
    border-radius: 8px;
    background: #FF7A1A;
    color: #1A1033;
    font-weight: 700;
    cursor: pointer;
}
.skip-link:focus{
    top: 0.8rem;
}

body{
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    max-width: 100%;
    font-family: 'Source Sans Pro',sans-serif;
}

`

export default GlobalStyle;