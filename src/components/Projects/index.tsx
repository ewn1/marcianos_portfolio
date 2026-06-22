import * as S from '../Content/styles'

// Aqui você vai colocar os links reais do GitHub ou do Deploy dos seus projetos
const projectsData = [
  {
    id: 1,
    title: 'EPlay',
    description:
      'Plataforma completa de e-commerce de jogos desenvolvida em React com TypeScript, Redux e Styled Components.',
    link: 'https://e-commerce-eplay.vercel.app/',
  },
  {
    id: 2,
    title: 'EFood',
    description:
      'Aplicativo de delivery de comida com checkout completo, carrinho dinâmico e integração de APIs.',
    link: 'https://e-commerce-efood-six.vercel.app/',
  },
  {
    id: 3,
    title: 'Gerenciador de Contatos',
    description:
      'Aplicação CRUD para gerenciamento de contatos utilizando React, Redux para estado global e persistência de dados no localStorage do navegador.',
    link: 'https://lista-contatos-gamma-beryl.vercel.app/',
  },
  {
    id: 4,
    title: 'WeePaper&3D',
    description:
      'E-commerce personalizado e responsivo desenvolvido sob medida para a loja de papelaria e impressões 3D.',
    link: 'https://weepaper3d.vercel.app/',
    status: 'em_andamento',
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
            <a href={project.link} target="_blank" rel="noreferrer">
              &gt; acessar_projeto
            </a>
          </S.ProjectCard>
        ))}
      </S.ProjectsGrid>
    </S.AboutMeBox>
  )
}

export default ProjectsList
