import { useState } from 'react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

import ProjectsList from '../Projects'
import * as S from './styles'
import space_dev from '../../assets/images/space_dev.png'

const Content = () => {
  // estado que recebe a string menu como parâmetro.
  const [activeSection, setActiveSection] = useState<
    'menu' | 'about' | 'projects' | 'contact'
  >('menu')

  // função para gerenciamento do clique dos botões.
  const handleButtonClick = (section: 'about' | 'projects' | 'contact') => {
    if (activeSection === section) {
      setActiveSection('menu')
    } else {
      setActiveSection(section)
    }
  }

  return (
    <S.ContentContainer>
      {/* ABOUT ME */}
      {(activeSection === 'menu' || activeSection === 'about') && (
        <button type="button" onClick={() => handleButtonClick('about')}>
          {activeSection === 'about' ? 'Voltar' : 'About me'}
        </button>
      )}
      {activeSection === 'about' && (
        <S.AboutMeBox>
          <h3>&gt; carregando_perfil...</h3>
          <p>
            Olá, meu nome é Edwin Marciano. Sou um desenvolvedor Front-End com
            bagagem profissional madura e focado em construir interfaces
            modernas, escaláveis, criativas e de alto impacto visual.
            <br />
            <br />
            Unindo meu domínio do ecossistema React/TypeScript a testes
            rigorosos (Cypress/Jest), garanto aplicações fluidas e altamente
            resilientes contra falhas. Atualmente, expando minha órbita para o
            Full Stack através da especialização em Python pela EBAC.
            <br />
            <br />
            Procura um especialista para transformar suas ideias em código
            sólido e elevar o nível do seu negócio? Inicie uma conexão na aba de
            contatos ou envie uma transmissão direta!
          </p>
        </S.AboutMeBox>
      )}

      {/* PROJECTS */}
      {(activeSection === 'menu' || activeSection === 'projects') && (
        <button type="button" onClick={() => handleButtonClick('projects')}>
          {activeSection === 'projects' ? 'Voltar' : 'Projects'}
        </button>
      )}
      {activeSection === 'projects' && <ProjectsList />}

      {/* CONTACT */}
      {(activeSection === 'menu' || activeSection === 'contact') && (
        <button type="button" onClick={() => handleButtonClick('contact')}>
          {activeSection === 'contact' ? 'Voltar' : 'Contact'}
        </button>
      )}
      {activeSection === 'contact' && (
        <S.AboutMeBox>
          <h3>&gt; estabelecendo_contato...</h3>
          <S.ContactList>
            <li>
              <FaGithub className="icon" />
              <span>GitHub:</span>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                https://github.com/ewn1
              </a>
            </li>
            <li>
              <FaLinkedin className="icon" />
              <span>LinkedIn:</span>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                linkedin.com/in/edwinmarciano-dev
              </a>
            </li>
            <li>
              <MdEmail className="icon" />
              <span>E-mail:</span>
              <p>ewn.francisco@gmail.com</p>
            </li>
          </S.ContactList>
        </S.AboutMeBox>
      )}

      <S.SpaceDev
        src={space_dev}
        alt="Space Developer"
        isMenuOpen={activeSection === 'menu'}
      />
    </S.ContentContainer>
  )
}

export default Content
