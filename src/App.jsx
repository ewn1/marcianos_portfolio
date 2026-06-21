import Content from './components/Content'
import Footer from './components/Footer'
import Header from './components/Header'
import { GlobalStyle } from './styles'

function App() {
  return (
    <>
      <GlobalStyle />
      <div className="container">
        <Header />
        <Content />
      </div>
      <Footer />
    </>
  )
}

export default App
