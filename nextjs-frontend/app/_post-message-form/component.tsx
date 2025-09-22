import { useState } from "react";

export default function PostMessageForm({
    onFormSubmit,
}: {
    onFormSubmit: ({
        data,
    }: {
        data: string;
    }) => void;
}) {
    const [message, setMessage] = useState("");

    function handleSendButtonClick() {
        onFormSubmit({ data: message });
        setMessage("")
    }

    return (
        <>
            <h2>Post message:</h2>
            <input
                type="text"
                placeholder="Message..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
            />
            <button onClick={handleSendButtonClick}>Send</button>
        </>
    )
}