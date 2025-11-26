import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import 'bootstrap/dist/css/bootstrap.min.css';


const Player = ({Nom, Equipe, Nationalite, Numero, Age, Image}) => {
  return (
    <div>
       <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={Image} />

      <Card.Body>
        <Card.Title> {Nom} </Card.Title>
      </Card.Body>
      
      <ListGroup className="list-group-flush">
        <ListGroup.Item> {Equipe} </ListGroup.Item>
        <ListGroup.Item> {Nationalite} </ListGroup.Item>
        <ListGroup.Item> {Numero} </ListGroup.Item>
        <ListGroup.Item> {Age} </ListGroup.Item>
      </ListGroup>

    </Card>
    </div>
  )
}

export default Player
