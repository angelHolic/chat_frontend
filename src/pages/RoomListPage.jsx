import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function RoomListPage() {
    const [allRooms, setAllRooms] = useState([]);
    const [myRoomIds, setMyRoomIds] = useState([]);
    const [roomName, setRoomName] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchAllRooms();
        fetchMyRooms();
    }, []);

    const fetchAllRooms = async () => {
        const response = await axios.get('http://localhost:8080/api/chat/rooms/all', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setAllRooms(response.data);
    };

    const fetchMyRooms = async () => {
        const response = await axios.get('http://localhost:8080/api/chat/rooms', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setMyRoomIds(response.data.map(r => r.id));
    };

    const createRoom = async () => {
        if (!roomName.trim()) return;
        await axios.post('http://localhost:8080/api/chat/rooms',
            { name: roomName },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setRoomName('');
        fetchAllRooms();
        fetchMyRooms();
    };

    const joinRoom = async (roomId) => {
        await axios.post(`http://localhost:8080/api/chat/rooms/${roomId}/join`, {},
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setMyRoomIds(prev => [...prev, roomId]);
        navigate(`/chat/${roomId}`);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div style={styles.container}>
            <div style={styles.inner}>
                <div style={styles.topRow}>
                    <h2 style={styles.title}>채팅방 목록</h2>
                    <button style={styles.logoutButton} onClick={handleLogout}>로그아웃</button>
                </div>
                <div style={styles.createRow}>
                    <input
                        style={styles.input}
                        placeholder="채팅방 이름"
                        value={roomName}
                        onChange={(e) => setRoomName(e.target.value)}
                    />
                    <button style={styles.createButton} onClick={createRoom}>만들기</button>
                </div>
                <div style={styles.list}>
                    {allRooms.map((room) => (
                        <div key={room.id} style={styles.roomItem}>
                            <span style={styles.roomName}>{room.name}</span>
                            {myRoomIds.includes(room.id)
                                ? <button style={styles.enterButton} onClick={() => navigate(`/chat/${room.id}`)}>입장</button>
                                : <button style={styles.joinButton} onClick={() => joinRoom(room.id)}>참여</button>
                            }
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
        padding: '40px 20px',
    },
    inner: {
        maxWidth: '500px',
        margin: '0 auto',
    },
    topRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    title: {
        fontSize: '22px',
        color: '#333',
        margin: 0,
    },
    logoutButton: {
        padding: '6px 14px',
        borderRadius: '6px',
        border: '1px solid #ddd',
        backgroundColor: '#fff',
        color: '#888',
        fontSize: '13px',
        cursor: 'pointer',
    },
    createRow: {
        display: 'flex',
        gap: '8px',
        marginBottom: '20px',
    },
    input: {
        flex: 1,
        padding: '10px 14px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: '#fff',
    },
    createButton: {
        padding: '10px 16px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#4f80ff',
        color: '#fff',
        fontSize: '14px',
        cursor: 'pointer',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    roomItem: {
        backgroundColor: '#fff',
        padding: '16px 20px',
        borderRadius: '10px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    roomName: {
        fontSize: '15px',
        color: '#333',
    },
    enterButton: {
        padding: '6px 14px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: '#4f80ff',
        color: '#fff',
        fontSize: '13px',
        cursor: 'pointer',
    },
    joinButton: {
        padding: '6px 14px',
        borderRadius: '6px',
        border: '1px solid #4f80ff',
        backgroundColor: '#fff',
        color: '#4f80ff',
        fontSize: '13px',
        cursor: 'pointer',
    },
};

export default RoomListPage;
