import { Routes, Route } from 'react-router-dom'
import './App.css'
import { Header } from './components/Header'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductPage'

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <div className="app__noise" aria-hidden />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
      </Routes>
    </div>
  )
}
