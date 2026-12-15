import Header from './components/Header'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <section className="hero">
        <div className="container">
          <h1>Welcome to My Website</h1>
          <p>
            This is a simple React homepage header UI created for React class 1 homework.
          </p>
          <a href="#" className="hero-btn">Learn More</a>
        </div>
      </section>
    </>
  )
}

export default App
