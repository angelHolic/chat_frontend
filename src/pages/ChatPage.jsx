import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

function ChatPage() {
    const { roomId } = useParams();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const token = localStorage.getItem('token');
    const clientRef = useRef(null);
    const bottomRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMessages();
        connectWebSocket();

        return () => {
            if (clientRef.current) clientRef.current.deactivate();
        };
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchMessages = async () => {
        const response = await axios.get(`http://localhost:8080/api/chat/rooms/${roomId}/messages`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setMessages(response.data);
    };

    const connectWebSocket = () => {
        const client = new Client({
            webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
            connectHeaders: { Authorization: `Bearer ${token}` },
            onConnect: () => {
                client.subscribe(`/topic/chat/${roomId}`, (message) => {
                    const received = JSON.parse(message.body);
                    setMessages((prev) => [...prev, received]);
                });
            }
        });
        client.activate();
        clientRef.current = client;
    };

    const sendMessage = () => {
        if (!input.trim()) return;
        clientRef.current.publish({
            destination: `/app/chat/${roomId}`,
            body: JSON.stringify({ content: input })
        });
        setInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    const handleLogout = () => {
        if (clientRef.current) clientRef.current.deactivate();
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button style={styles.backButton} onClick={() => navigate('/rooms')}>← 뒤로</button>
                <span style={styles.headerTitle}>채팅방</span>
                <button style={styles.logoutButton} onClick={handleLogout}>로그아웃</button>
            </div>
            <div style={styles.messageList}>
                {messages.map((m, i) => (
                    <div key={i} style={styles.messageItem}>
                        <span style={styles.sender}>{m.senderUsername}</span>
                        <span style={styles.content}>{m.content}</span>
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>
            <div style={styles.inputRow}>
                <input
                    style={styles.input}
                    placeholder="메시지 입력"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button style={styles.sendButton} onClick={sendMessage}>전송</button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#fff',
        padding: '14px 20px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    backButton: {
        border: 'none',
        backgroundColor: 'transparent',
        fontSize: '14px',
        color: '#4f80ff',
        cursor: 'pointer',
        padding: '0',
    },
    headerTitle: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    logoutButton: {
        border: '1px solid #ddd',
        backgroundColor: '#fff',
        fontSize: '13px',
        color: '#888',
        cursor: 'pointer',
        padding: '6px 12px',
        borderRadius: '6px',
    },
    messageList: {
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    messageItem: {
        backgroundColor: '#fff',
        padding: '10px 14px',
        borderRadius: '10px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        maxWidth: '70%',
    },
    sender: {
        fontSize: '12px',
        color: '#4f80ff',
        fontWeight: 'bold',
        marginRight: '8px',
    },
    content: {
        fontSize: '14px',
        color: '#333',
    },
    inputRow: {
        display: 'flex',
        gap: '8px',
        padding: '14px 20px',
        backgroundColor: '#fff',
        boxShadow: '0 -1px 4px rgba(0,0,0,0.06)',
    },
    input: {
        flex: 1,
        padding: '10px 14px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none',
    },
    sendButton: {
        padding: '10px 18px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#4f80ff',
        color: '#fff',
        fontSize: '14px',
        cursor: 'pointer',
    },
};

export default ChatPage;
