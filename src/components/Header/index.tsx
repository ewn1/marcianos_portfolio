import marciano_profile from '../../assets/images/marciano_profile.jpg'

import * as S from './styles'

const Header = () => (
  <S.HeaderContainer>
    <img src={marciano_profile} alt="Edwin's photo" />
    <p>Marciano's</p>
    <span className="elemento-eletrico"></span>
  </S.HeaderContainer>
)

export default Header
