import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import ThemeToggle from './components/ThemeToggle.jsx'
import ContactUs from './pages/ContactUs.jsx'

function Home() {
  return <h1 style={{ color: 'green' }}>سلام فصل</h1>
}

function App() {
  return (
    <BrowserRouter>
      <div dir="rtl">
        <header className="app-header">
          <nav className="app-nav">
            <Link to="/">خانه</Link>
            <Link to="/contact">تماس با ما</Link>
          </nav>
          <ThemeToggle />
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
