import * as S from './styles'

import space_dev from '../../assets/images/space_dev.png'

const Content = () => (
  <S.ContentContainer>
    <button type="button">About me</button>
    <button type="button">Projects</button>
    <button type="button">Contact</button>
    <S.SpaceDev src={space_dev}></S.SpaceDev>
  </S.ContentContainer>
)

export default Content
