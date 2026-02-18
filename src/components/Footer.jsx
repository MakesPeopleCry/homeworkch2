const Footer = ({ year }) => {
  return (
    <footer className="footer">
      <p>© {year} Jeff Watts</p>
      <div className="socials">
        <a href="#">LinkedIn</a>&nbsp;
|&nbsp;

        <a href="#">GitHub</a>&nbsp;
|&nbsp;
  
        <a href="#">Email</a>
      </div>
    </footer>
  )
}

export default Footer