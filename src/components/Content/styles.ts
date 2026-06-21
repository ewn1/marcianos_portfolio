import styled from 'styled-components'
import { breakpoints, Colors } from '../../styles'

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;

  button {
    font-family: 'Roboto Mono', monospace;
    width: 30%;
    max-width: 90%;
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
      width: 70%;
    }
  }
`
