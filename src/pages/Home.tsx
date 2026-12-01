import { Link } from 'react-router-dom'
export default function Home() {
  return <main className="wrap">
    <h1>Programar não se decora. Se aprende fazendo.</h1>
    <p className="sub">Entre no jogo, resolva desafios reais e transforme suas ideias em código.</p>
    <div className="row"><Link className="btn" to="/cadastro">Começar gratuitamente</Link><Link className="btn alt" to="/academia">Explorar linguagens</Link></div>
    <p className="slogan">Jogue. Codifique. Evolua.</p>
    <p className="sub">Trilhas disponíveis: HTML, CSS e JavaScript. C#, Python, Java e SQL: em breve.</p>
  </main>
}
