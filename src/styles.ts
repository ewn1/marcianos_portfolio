import { createGlobalStyle } from 'styled-components'

export const Colors = {
  bgBlack: '#000000',
  purple: '#7f5af0',
  lightPurple: '#b498ff',
  pinkNeon: '#ff79c6',
  white: '#fffffe',
  warningYellow: '#f1fa8c',
  buttonBg: '127, 90, 240, 0.12', // Roxo translúcido para os botões

  // cores para a galáxia
  starWhite: '#f8fafc',
  silverLight: '#e2e8f0',
  silver: '#cbd5e1',
  stellarBlue: '#8be9fd',
  spaceGray: '#94a3b8',
  dustGray: '#64748b',
}

export const breakpoints = {
  desktop: '1024px',
  tablet: '768px',
}

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style: none;
  }

  html {
    overflow-y: scroll;
  }

  body, #root {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    font-family: 'Roboto Mono', monospace;
    background-color: ${Colors.bgBlack};
    color: ${Colors.white};
  }

  .container {
    flex: 1;
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;

    position: relative;
    z-index: 1;

    @media (max-width: ${breakpoints.desktop}) {
      max-width: 80%;
    }
  }
`
