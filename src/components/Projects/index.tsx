import * as S from '../Content/styles'

const projectsData = [
  {
    id: 1,
    title: 'Sales Flow B2B',
    description:
      'Plataforma SaaS de gestão comercial B2B: importação de vendas por CSV e dashboard de indicadores (receita, ticket médio, evolução mensal, categoria, segmento, UF e melhores clientes) com filtro de período. Importação assíncrona com Celery e Redis, relatório de erros por linha e reimportação idempotente; API REST com Django REST Framework, JWT, PostgreSQL e isolamento de dados por usuário. Front-end com React, TypeScript, Redux Toolkit e Recharts: responsivo, tema claro e escuro, gráficos com alternativa em tabela (WCAG AA) e carregamento sob demanda que reduziu o bundle principal em 51%. 347 testes automatizados (141 com Pytest, 206 com Vitest e React Testing Library) escritos antes do código (TDD), CI no GitHub Actions e ambiente com Docker Compose. Em evolução: módulo de CRM (gestão de clientes e pedidos), filtros avançados no painel e deploy.',
    deploy: 'https://github.com/ewn1/salesflow-b2b',
    github: 'https://github.com/ewn1/salesflow-b2b',
    status: 'em_andamento',
  },
  {
    id: 2,
    title: 'Arcane Auctions',
    description:
      'Plataforma de leilões de cartas de Magic: The Gathering: back-end com Django REST Framework, PostgreSQL e Docker; front-end com React, TypeScript e CSS Modules; deploy no Render e no NeonDB. Regras de lance com trava de concorrência (transaction.atomic e select_for_update), anti-sniping e valores monetários em Decimal. Liquidação idempotente dos lotes, comprovante público e trilha de auditoria à prova de adulteração com cadeia de hashes HMAC-SHA256.',
    deploy: 'https://arcane-auctions.onrender.com/',
    github: 'https://github.com/ewn1/arcane-auctions',
  },
  {
    id: 3,
    title: 'Pirate Battle',
    description:
      'Jogo de batalha naval 2D desenvolvido com React, TypeScript em modo strict e PixiJs. Motor de jogo com simulação em passo fixo (1/60s), memória estável em 20 ciclos de partida e suíte de 94 testes end-to-end.',
    deploy: 'https://pirate-battle-three.vercel.app/',
    github: 'https://github.com/ewn1/pirate_battle',
  },
  {
    id: 4,
    title: 'True is Tough',
    description:
      'Rede social inspirada no Twitter desenvolvida com arquitetura full-stack (React, TypeScript, Django REST Framework, PostgreSQL) e deploy em nuvem.',
    deploy: 'https://trueistough.vercel.app/',
    github: 'https://github.com/ewn1/marcianos_social_media-tit',
  },
  {
    id: 5,
    title: 'EPlay',
    description:
      'Plataforma completa de e-commerce de jogos desenvolvida em React com TypeScript, Redux e Styled Components.',
    deploy: 'https://e-commerce-eplay.vercel.app/',
    github: 'https://github.com/ewn1/e-commerce_eplay',
  },
  {
    id: 6,
    title: 'EFood',
    description:
      'Aplicativo de delivery de comida com checkout completo, carrinho dinâmico e integração de APIs.',
    deploy: 'https://e-commerce-efood-six.vercel.app/',
    github: 'https://github.com/ewn1/e-commerce_efood',
  },
  {
    id: 7,
    title: 'Gerenciador de Contatos',
    description:
      'Aplicação CRUD para gerenciamento de contatos utilizando React, Redux para estado global e persistência de dados no localStorage do navegador.',
    deploy: 'https://lista-contatos-gamma-beryl.vercel.app/',
    github: 'https://github.com/ewn1/ebac-task-gerenciamento_contatos',
  },
  {
    id: 8,
    title: 'WeePaper&3D',
    description:
      'E-commerce personalizado e responsivo desenvolvido sob medida para a loja de papelaria e impressões 3D.',
    deploy: 'https://weepaper3d.vercel.app/',
    github: 'https://github.com/ewn1/e-commerce_weepaper3d',
    status: 'em_andamento',
  },
  {
    id: 9,
    title: 'Disney Landing Page',
    description:
      'Landing page inspirada no site da Disney, desenvolvida com HTML, SCSS e Javascript',
    deploy: 'https://landingpage-disney.vercel.app/',
    github: 'https://github.com/ewn1/ebac-course-disney_landing_page',
  },
]

const ProjectsList = () => {
  return (
    <S.AboutMeBox>
      <h3>&gt; inicializando_projetos...</h3>
      <S.ProjectsGrid>
        {projectsData.map((project) => (
          <S.ProjectCard key={project.id}>
            <div className="card-header">
              <h4>{project.title}</h4>
              {project.status === 'em_andamento' && (
                <S.WarningTag>[em_andamento]</S.WarningTag>
              )}
            </div>
            <p>{project.description}</p>
            <div className="card-links">
              <a href={project.deploy} target="_blank" rel="noreferrer">
                &gt; acessar_projeto
              </a>
              <a href={project.github} target="_blank" rel="noreferrer">
                &gt; acessar_no_github
              </a>
            </div>
          </S.ProjectCard>
        ))}
      </S.ProjectsGrid>
    </S.AboutMeBox>
  )
}

export default ProjectsList
