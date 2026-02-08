<<<<<<< HEAD
import React, { useState, useEffect, useRef } from 'react';
import { api } from '../api/client.js';

export default function ChatSidebar({ isAuthenticated, user }) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const messagesContainerRef = useRef(null);

    const scrollToBottom = () => {
        const el = messagesContainerRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    };

    useEffect(() => {
        const loadChat = async () => {
            try {
                const data = await api('/chat');
                setMessages(data);
            } catch (e) {
                console.error(e.message);
            }
        };

        loadChat();
        const interval = setInterval(loadChat, 3000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        try {
            const tempMsg = { author: user?.username || 'Я', text: text };
            setMessages(prev => [...prev, tempMsg]);

            const currentText = text;
            setText('');

            await api('/chat', { method: 'POST', body: { text: currentText } });

            const data = await api('/chat');
            setMessages(data);
        } catch (e) {
            alert(e.message);
        }
    };

    return (
        <div className="chat-window">
            <h3 className="section-title">ЛЕГЕНДАРНЫЙ <span className="dot">Чат</span></h3>
            <div ref={messagesContainerRef} className="chat-messages-area custom-scroll">
                {messages.length > 0 ? (
                    messages.map((m, i) => (
                        <div key={i} className="chat-bubble">
                            <span className="chat-user">{m.author}</span>
                            <p className="comment-text">{m.text}</p>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">Сообщений нет</div>
                )}
            </div>
            {isAuthenticated ? (
                <form className="comment-form" onSubmit={handleSend}>
                    <input
                        className="modern-input"
                        placeholder="Чат..."
                        value={text}
                        onChange={e => setText(e.target.value)}
                    />
                    <button type="submit" className="send-btn">➜</button>
                </form>
            ) : (
                <div className="empty-state" style={{fontSize: '0.8rem'}}>
                    Войдите, чтобы писать в чат
                </div>
            )}
        </div>
    );
=======
import React, { useState, useEffect, useRef } from 'react';
import { api } from '../api/client.js';

export default function ChatSidebar({ isAuthenticated, user }) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const loadChat = async () => {
            try {
                const data = await api('/chat');
                setMessages(data);
            } catch (e) {
                console.error(e.message);
            }
        };

        loadChat();
        const interval = setInterval(loadChat, 3000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        try {
            const tempMsg = { author: user?.username || 'Я', text: text };
            setMessages(prev => [...prev, tempMsg]);

            const currentText = text;
            setText('');

            await api('/chat', { method: 'POST', body: { text: currentText } });

            const data = await api('/chat');
            setMessages(data);
        } catch (e) {
            alert(e.message);
        }
    };

    return (
        <div className="chat-window">
            <h3 className="section-title">ЛЕГЕНДАРНЫЙ <span className="dot">Чат</span></h3>
            <div className="chat-messages-area custom-scroll">
                {messages.length > 0 ? (
                    messages.map((m, i) => (
                        <div key={i} className="chat-bubble">
                            <span className="chat-user">{m.author}</span>
                            <p className="comment-text">{m.text}</p>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">Сообщений нет</div>
                )}
                <div ref={messagesEndRef} />
            </div>
            {isAuthenticated ? (
                <form className="comment-form" onSubmit={handleSend}>
                    <input
                        className="modern-input"
                        placeholder="Чат..."
                        value={text}
                        onChange={e => setText(e.target.value)}
                    />
                    <button type="submit" className="send-btn">➜</button>
                </form>
            ) : (
                <div className="empty-state" style={{fontSize: '0.8rem'}}>
                    Войдите, чтобы писать в чат
                </div>
            )}
        </div>
    );
>>>>>>> 2492deae4a0212fef257663c7b5a19ec48123699
}