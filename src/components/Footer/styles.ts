import styled from 'styled-components'
import { breakpoints, Colors } from '../../styles'

export const FooterContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: ${Colors.white};
  font-size: 14px;
  padding: 24px;
  position: relative;
  z-index: 1;

  @media (max-width: ${breakpoints.tablet}) {
    text-align: center;
  }
`
