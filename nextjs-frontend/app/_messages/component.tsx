import { Message } from "../_types/message.interface";

export default function Messages({
    messages,
}: {
    messages: Message[];
}) {
    return (
        <ul>
            {messages.map((message) => (
                <li key={message.id}>
                    <p>{message.data}</p>
                    <button>Delete</button>
                </li>
            ))}
        </ul>
    )
}