import styled, { keyframes } from 'styled-components'
import { breakpoints, Colors } from '../../styles'

interface SpaceDevProps {
  isMenuOpen: boolean
}

// efeito de digitação expandindo a largura
const typewriter = keyframes`
  from { width: 0; }
  to { width: 100%; }
`

// Animação para o cursor piscando no final do título
const blinkCursor = keyframes`
  from, to { border-color: transparent; }
  50% { border-color: ${Colors.purple}; }
`

// Animação para o texto do parágrafo surgir suavemente após a digitação
const fadeInSuave = keyframes`
  to { opacity: 1; }
`

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;
  position: relative;

  button {
    -webkit-tap-highlight-color: transparent;
    font-family: 'Roboto Mono', monospace;
    width: 100%;
    max-width: 320px;

    background-color: rgba(${Colors.buttonBg});
    backdrop-filter: blur(12px); /* Desfoque do fundo (galáxia) */
    -webkit-backdrop-filter: blur(12px); /* Suporte para Safari */
    border: 1px solid ${Colors.purple};
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);

    padding: 16px;
    margin-bottom: 16px;
    border-radius: 24px;
    color: ${Colors.white};
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition:
      background 0.3s ease,
      transform 0.2s ease,
      border-color 0.3s ease,
      box-shadow 0.3s ease;

    &:hover {
      background-color: rgba(127, 90, 240, 0.25);
      border-color: ${Colors.pinkNeon};
      box-shadow:
        0 0 20px rgba(255, 121, 198, 0.4),
        0 8px 32px 0 rgba(0, 0, 0, 0.37);
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }

    @media (max-width: ${breakpoints.tablet}) {
      max-width: 280px;
    }
  }
`

export const AboutMeBox = styled.div`
  background-color: #0b0b0d;
  border: 2px solid ${Colors.purple};
  border-radius: 12px;
  padding: 24px;
  width: 100%;
  max-width: 450px;
  margin-bottom: 24px;
  box-shadow: 0 0 20px rgba(127, 90, 240, 0.15);

  h3 {
    font-size: 16px;
    color: ${Colors.lightPurple};
    margin-bottom: 12px;

    /* Regras do efeito de digitação */
    overflow: hidden;
    white-space: nowrap;
    border-right: 3px solid ${Colors.purple};
    width: 0;

    animation:
      ${typewriter} 1.5s steps(25, end) forwards,
      ${blinkCursor} 0.75s step-end infinite;
  }

  p {
    font-size: 14px;
    line-height: 1.6;
    color: ${Colors.white};
    opacity: 0;

    animation: ${fadeInSuave} 0.8s ease-in forwards;
    animation-delay: 1.5s;
  }

  @media (max-width: ${breakpoints.tablet}) {
    max-width: 90%;
    padding: 16px;
  }
`

export const SpaceDev = styled.img<SpaceDevProps>`
  position: absolute;
  right: -5%;
  bottom: 0px;
  height: 350px;
  pointer-events: none;

  animation: flutuarEspacial 6s ease-in-out infinite;

  @keyframes flutuarEspacial {
    0% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-15px) rotate(2deg);
    }
    100% {
      transform: translateY(0px) rotate(0deg);
    }
  }

  @media (max-width: ${breakpoints.desktop}) {
    right: -2%;
    height: 300px;
  }

  @media (max-width: ${breakpoints.tablet}) {
    display: ${(props) => (props.isMenuOpen ? 'block' : 'none')};
    position: static;
    height: 220px;
    margin-top: 32px;
    margin-bottom: 16px;
  }
`

export const ProjectsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 16px;
  opacity: 0;

  animation: ${fadeInSuave} 0.8s ease-in forwards;
  animation-delay: 1.5s;

  p {
    animation: none !important;
    opacity: 1 !important;
  }
`

export const ProjectCard = styled.div`
  border-left: 3px solid ${Colors.purple};
  padding-left: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .card-header {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  h4 {
    font-size: 16px;
    color: ${Colors.lightPurple};
  }

  p {
    font-size: 13px !important;
    line-height: 1.4 !important;
    color: ${Colors.white};
  }

  a {
    display: block;
    font-size: 13px;
    color: ${Colors.purple};
    text-decoration: none;
    font-weight: bold;
    margin-top: 4px;
    transition: color 0.2s ease;

    &:hover {
      color: ${Colors.pinkNeon};
      text-shadow: 0 0 5px ${Colors.pinkNeon};
    }
  }
`

export const ContactList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
  opacity: 0;

  animation: ${fadeInSuave} 0.8s ease-in forwards;
  animation-delay: 1.5s;

  li {
    font-size: 14px;
    display: flex;
    gap: 10px;
    align-items: center;
    flex-wrap: wrap;
  }

  .icon {
    font-size: 18px;
    color: ${Colors.lightPurple};
    flex-shrink: 0;
  }

  span {
    color: ${Colors.white};
    font-weight: 500;
  }

  a {
    color: ${Colors.lightPurple};
    text-decoration: none;
    font-weight: bold;
    transition:
      color 0.2s ease,
      text-shadow 0.2s ease;

    &:hover {
      color: ${Colors.pinkNeon};
      text-shadow: 0 0 8px ${Colors.pinkNeon};
    }
  }

  p {
    display: inline;
    font-size: 14px !important;
    color: ${Colors.white} !important;
    animation: none !important;
    opacity: 1 !important;
  }
`

export const WarningTag = styled.span`
  font-size: 11px;
  font-weight: bold;
  color: ${Colors.warningYellow};
  text-shadow: 0 0 5px rgba(241, 250, 140, 0.3);
  letter-spacing: 0.5px;
`
