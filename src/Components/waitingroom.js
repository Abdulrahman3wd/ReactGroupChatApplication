import { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";

const WaitingRoom = ({ joinChatRoom }) => {
  const [username, setUsername] = useState('');
  const [chatroom, setChatroom] = useState('');

  return (
    <Form onSubmit={e => {
      e.preventDefault();
      joinChatRoom(username, chatroom);
    }}>
        <Row className="p-5">
            <Col sm={12}>
                <Form.Group>
                    <Form.Control
                        placeholder="username"
                        className="my-2"
                        value={username}
                        onChange={e => setUsername(e.target.value)} />
                    <Form.Control
                        placeholder="chatroom"
                        value={chatroom}
                        onChange={e => setChatroom(e.target.value)}
            />
                    </Form.Group>
        </Col>

        <Col sm={12}>
            <hr />
            <Button variant="success" type="submit">Join</Button>
        </Col>
        </Row>
    </Form>
);
};

export default WaitingRoom;
