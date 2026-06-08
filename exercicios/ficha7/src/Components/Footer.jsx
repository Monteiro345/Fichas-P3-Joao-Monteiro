import { Container, Row, Col } from 'reactstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer style={{ backgroundColor: '#1b1c1d', color: '#fff', padding: '30px 0' }}>
      <Container>
        <Row>
          <Col md="4">
            <h5>FilmesApp</h5>
            <p style={{ color: '#aaa' }}>Projeto da UC de Programação III — ISMT 2025/2026.</p>
          </Col>
          <Col md="4">
            <h5>Navegação</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><Link to="/" style={{ color: '#ccc' }}>Início</Link></li>
              <li><Link to="/filmes-table" style={{ color: '#ccc' }}>Filmes (tabela)</Link></li>
              <li><Link to="/filmes-card" style={{ color: '#ccc' }}>Filmes (card)</Link></li>
              <li><Link to="/contacts" style={{ color: '#ccc' }}>Contactos</Link></li>
            </ul>
          </Col>
          <Col md="4">
            <h5>Contacto</h5>
            <p style={{ color: '#aaa' }}>13341@estudante.ismt.pt</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
