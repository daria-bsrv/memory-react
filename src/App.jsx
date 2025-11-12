import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import GamePage from './GamePage/GamePage.jsx'
import MainPage from './MainPage/MAinPage.jsx'
import ImagePage from './imagePage/imagePage.jsx'







function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element = { <MainPage />} />
        <Route path="/game" element = { <GamePage />} />
        <Route path="/image" element = { <ImagePage />} />
        <Route path="*" element= { <MainPage/> }></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
