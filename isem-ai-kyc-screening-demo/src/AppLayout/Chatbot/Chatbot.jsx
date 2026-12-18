import { useEffect, useRef, useState } from "react";
import { Button, Input } from "antd";
import { ChatbotIcon, ChatMinusIcon, ChatRefreshIcon } from "../../assets/SVGIcon/SVGLogo";
import "./Chatbot.scss";

// AI chat panel, Figma "Expand Panel, Chatbot" (500x450). There is no chat
// API here: like devtest's AIDA, every question gets the same reply.
const WELCOME = { from: "bot", text: "Welcome to AI Chatbot. How can I assist you today?" };
const REPLY = "I'm only able to assist with data and report-related requests. Try prompts "
    + "such as 'Show me the list of staff in PDF' or 'Give me the customer account report "
    + "in Excel'. Please specify your preferred format — PDF or Excel.";
const REPLY_DELAY = 600;

export default function Chatbot({ onClose }) {
    const [messages, setMessages] = useState([WELCOME]);
    const [draft, setDraft] = useState("");
    const listRef = useRef(null);
    const replyTimer = useRef();
    const canSend = draft.trim() !== "";

    // Keep the newest message in view.
    useEffect(() => {
        const list = listRef.current;
        list.scrollTop = list.scrollHeight;
    }, [messages]);

    useEffect(() => () => clearTimeout(replyTimer.current), []);

    const send = () => {
        if (!canSend) return;
        setMessages((list) => [...list, { from: "user", text: draft.trim() }]);
        setDraft("");
        clearTimeout(replyTimer.current);
        replyTimer.current = setTimeout(() => {
            setMessages((list) => [...list, { from: "bot", text: REPLY }]);
        }, REPLY_DELAY);
    };

    const restart = () => {
        clearTimeout(replyTimer.current);
        setMessages([WELCOME]);
        setDraft("");
    };

    return (
        <section className="chatbot" aria-labelledby="chatbot-title">
            <header className="chatbot-header">
                <ChatbotIcon />
                <h2 id="chatbot-title" className="chatbot-title">Chatbot</h2>
                <div className="chatbot-controls">
                    <Button type="text" className="chatbot-control" aria-label="Start a new chat" onClick={restart}>
                        <ChatRefreshIcon />
                    </Button>
                    <Button type="text" className="chatbot-control" aria-label="Minimise chat" onClick={onClose}>
                        <ChatMinusIcon />
                    </Button>
                </div>
            </header>

            <ol ref={listRef} className="chatbot-messages" aria-live="polite">
                {messages.map((message, index) => (
                    <li
                        // The list only grows or restarts, so the index is stable.
                        key={index}
                        className={`chatbot-message chatbot-message-${message.from}`}
                    >
                        {message.text}
                    </li>
                ))}
            </ol>

            <div className="chatbot-write">
                <Input
                    className="chatbot-input"
                    placeholder="Ask Chatbot..."
                    aria-label="Ask Chatbot"
                    bordered={false}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onPressEnter={send}
                />
                <Button type="primary" className="chatbot-send" disabled={!canSend} onClick={send}>
                    Send
                </Button>
            </div>
        </section>
    );
}
