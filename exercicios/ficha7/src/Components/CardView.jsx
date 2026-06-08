import { Card, CardBody, CardTitle, CardText, Row, Col } from 'reactstrap'

function CardView({ dados }) {
  if (!dados || dados.length === 0) return <p>Sem dados para mostrar.</p>

  return (
    <Row>
      {dados.map((item, i) => (
        <Col md="4" key={i} className="mb-3">
          <Card>
            <CardBody>
              {Object.entries(item).map(([k, v]) => (
                <div key={k}>
                  <CardTitle tag="h6">{k}</CardTitle>
                  <CardText>{String(v)}</CardText>
                </div>
              ))}
            </CardBody>
          </Card>
        </Col>
      ))}
    </Row>
  )
}

export default CardView
