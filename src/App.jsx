import Article from './components/Article'
import Footer from './components/Footer'
import Header from './components/Header'
import SecondArticle from './components/SecondArticle'
import Secondslider from './components/Secondslider'
import Slider from './components/Slider'

const App = () => {
  return (
    <div>
      <Header/>
      <Article/>
      <Slider/>
      <SecondArticle/>
      <Secondslider/>
      <Footer/>
    </div>
  )
}

export default App