import styled from 'styled-components'
import { Colors } from '../../styles'

export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 40px;

  img {
    max-height: 136px;
    border-radius: 50%;
    border: 2px solid ${Colors.purple};
    margin-bottom: 18px;
  }

  p {
    font-size: 18px;
  }
`
