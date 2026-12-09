import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Task 0
import WelcomeMessage from './components/WelcomeMessage'

// Task 1
import Header from './components/Header'
import MainContent from './components/MainContent'
import Footer from './components/Footer'

// Task 2
import UserProfile from './components/UserProfile'

// Task 4
import Counter from './components/Counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <UserProfile />
      <MainContent>
        <Counter />
      </MainContent>
      <Footer />
    </>
  )
}

export default App
