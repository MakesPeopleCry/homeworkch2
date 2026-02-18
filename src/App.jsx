import Header from './components/Header.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

const App = () => {

  const hobbies = [
    'Building Web Apps',
    'Learning AI',
    'Spending Time with Family',
    'Gaming',
    'Community Involvement'
  ]

  return (
    <>
      <Header
        name="Jeff Watts"
        tagline="Software & Web Development Student"
      >
        <Nav />
      </Header>

      <main className="container">
        <section className="about">
          <h2>About Me</h2>
          <p>
            I am studying Software & Web Development and enjoy building applications,
            solving problems, and learning new technologies.
          </p>
        </section>

        <section className="list">
          <h2>Things I Enjoy</h2>
          <ul>
            {hobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </section>
      </main>

      <Footer year={new Date().getFullYear()} />
    </>
  )
}

export default App
