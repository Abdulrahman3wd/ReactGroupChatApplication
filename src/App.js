import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { Col, Container, Row } from 'react-bootstrap';
import WaitingRoom from './Components/waitingroom';
import ChatRoom from './Components/chatroom';
import { useState } from 'react';
import { HubConnectionBuilder, LogLevel, HttpTransportType } from '@microsoft/signalr';

function App() {
  const [conn, setConnection] = useState();
  const [messages, setMessages] = useState([]);

  const joinChatRoom = async (username, chatroom) => {
    try {
      localStorage.setItem("userName", username);

      const connection = new HubConnectionBuilder()
        .withUrl("http://localhost:5219/chat", {
          skipNegotiation: true,
          transport: HttpTransportType.WebSockets
        })
        .configureLogging(LogLevel.Information)
        .build();

      connection.on("ReceiveMessage", (sender, message) => {
        console.log(`[ReceiveMessage] ${sender}: ${message}`);
        setMessages(messages => [...messages, { username: sender, msg: message }]);
      });

      connection.on("ReceiveSpecificMessage", (sender, message) => {
        console.log(`[ReceiveSpecificMessage] ${sender}: ${message}`);
        setMessages(messages => [...messages, { username: sender, msg: message }]);
      });

      await connection.start();
      await connection.invoke("JoinSpecificChatRoom", { userName: username, chatRoom: chatroom });

      // await connection.invoke("SendMessage", `admin: ${username} has joined to Room`);

      setConnection(connection);
    } catch (error) {
      console.error("Connection failed: ", error);
    }
  };

  const sendMessage = async (message) => {
    if (!conn) return;
    try {
      await conn.invoke("SendMessage", message); // اسم الميثود الصحيح من السيرفر
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div>
      <main>
        <Container>
          <Row className="px-5 my-5">
            <Col sm={12}>
              <h1 className='font-weight-white'>Welcome To Chat App</h1>
            </Col>
          </Row>

          {!conn ? (
            <WaitingRoom joinChatRoom={joinChatRoom} />
          ) : (
            <ChatRoom messages={messages} sendMessage={sendMessage} />
          )}
        </Container>
      </main>
    </div>
  );
}

export default App;
