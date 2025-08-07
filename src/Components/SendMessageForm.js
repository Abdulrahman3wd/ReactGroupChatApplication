import React, { useState } from "react";
import "./SendMessageForm.css";

import { Form, InputGroup, Button } from "react-bootstrap";

const SendMessageForm = ({ sendMessage }) => {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (msg.trim() === "") return;
    sendMessage(msg);
    setMsg("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Type your message..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="dark-input"
        />
        <Button type="submit" variant="primary">
          Send
        </Button>
      </InputGroup>
    </Form>
  );
};

export default SendMessageForm;
