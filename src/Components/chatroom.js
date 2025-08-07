import { Col, Container, Row, Card } from "react-bootstrap";
import MessageContainer from "./messagecontainer";
import SendMessageForm from "./SendMessageForm";
import { useEffect, useRef } from "react";

const ChatRoom = ({ messages, sendMessage }) => {
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <Container
      fluid
      className="chat-room-bg d-flex justify-content-center align-items-center py-4"
      style={{ minHeight: "100vh", backgroundColor: "#0d0d0d" }}
    >
      <Card
        className="w-100 shadow"
        style={{
          maxWidth: "800px",
          height: "90vh",
          display: "flex",
          flexDirection: "column",
          borderRadius: "15px",
          overflow: "hidden",
          backgroundColor: "#1e1e1e",
          color: "#fff",
        }}
      >
        <Card.Header className="bg-dark text-white text-center py-3 border-bottom">
          <h5>Room</h5>
        </Card.Header>

        <Card.Body
          className="p-3 chat-scroll"
          style={{
            flex: 1,
            overflowY: "auto",
            backgroundColor: "#121212",
          }}
        >
          <MessageContainer messages={messages} />
          <div ref={messageEndRef} />
        </Card.Body>

        <Card.Footer
          className="px-3 py-2 border-top"
          style={{ backgroundColor: "#1e1e1e" }}
        >
          <SendMessageForm sendMessage={sendMessage} />
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default ChatRoom;
