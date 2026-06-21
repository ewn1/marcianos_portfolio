import styled from 'styled-components'
import { breakpoints, Colors } from '../../styles'

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;

  button {
    font-family: 'Roboto Mono', monospace;
    width: 100%;
    max-width: 320px;
    background-color: ${Colors.purple};
    padding: 16px;
    margin-bottom: 16px;
    border: none;
    border-radius: 24px;
    color: ${Colors.white};
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition:
      background 0.3s ease,
      transform 0.2s ease;

    &:hover {
      background-color: ${Colors.lightPurple};
      box-shadow: 0 0 10px ${Colors.lightPurple};
    }

    @media (max-width: ${breakpoints.tablet}) {
      max-width: 280px;
    }
  }
`

export const SpaceDev = styled.img`
  position: absolute;
  right: 10%;
  bottom: 15%;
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

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`
