"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Message } from "./_types/message.interface";
import PostMessageForm from "./_post-message-form/component";
import Messages from "./_messages/component";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState<any>()

  async function fetchMessages() {
    try {
      console.log("fetching messages...")
      const response = await fetch("https://fantastic-parakeet-jqvrp79gp4vhj6p7-3000.app.github.dev/messages");
      const body = await response.json();
      setMessages(body);
    } catch (error) {
      setError(error)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  async function handlePostMessageFormSubmit({
    data,
  }: {
    data: string;
  }) {
    await fetch("https://fantastic-parakeet-jqvrp79gp4vhj6p7-3000.app.github.dev/messages", {
      method: "POST",
      body: JSON.stringify({
        data
      })
    });
    await fetchMessages();
  }

  return (
    <div>
      <PostMessageForm onFormSubmit={(message) => handlePostMessageFormSubmit(message)} />
      <Messages messages={messages} />
      {error && <pre>{Object.keys(error)}</pre>}
    </div>
  );
}
