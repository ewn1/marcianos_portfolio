import Content from './components/Content'
import Footer from './components/Footer'
import Galaxy from './components/GalaxyBg/Galaxy'
import Header from './components/Header'

import { GlobalStyle } from './styles'

function App() {
  return (
    <>
      <GlobalStyle />
      <Galaxy />
      <div className="container">
        <Header />
        <Content />
      </div>
      <Footer />
    </>
  )
}

export default App
