import React from "react";
import { ListGroup } from "react-bootstrap";
import "./messagecontainer.css";

const MessageContainer = ({ messages }) => {
  const currentUser = localStorage.getItem("userName");

  return (
    <ListGroup variant="">
      {messages.map((msg, index) => {
        const isCurrentUser = msg.username === currentUser;

        return (
          <ListGroup.Item
            key={index}
            className={`message-item ${isCurrentUser ? "sent" : "received"}`}
          >
            <div className="message-content">
              <div className="message-user">{msg.username}</div>
              <div className="message-text">{msg.msg}</div>
            </div>
          </ListGroup.Item>
        );
      })}
    </ListGroup>
  );
};

export default MessageContainer;
