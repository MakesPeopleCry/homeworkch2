const Header = ({ name, tagline, children }) => {
  return (
    <header className="header">
      <h1>{name}</h1>
      <p className="tagline">{tagline}</p>
      {children}
    </header>
  )
}


export default Header