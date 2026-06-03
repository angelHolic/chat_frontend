import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function SignupPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSignup = async () => {
        try {
            await axios.post('http://localhost:8080/api/auth/signup', {
                username,
                password,
                email
            });
            alert('회원가입 성공');
            navigate('/');
        } catch (e) {
            alert('회원가입 실패');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.box}>
                <h2 style={styles.title}>회원가입</h2>
                <input
                    style={styles.input}
                    placeholder="아이디"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    style={styles.input}
                    type="password"
                    placeholder="비밀번호"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <input
                    style={styles.input}
                    placeholder="이메일"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button style={styles.primaryButton} onClick={handleSignup}>회원가입</button>
                <button style={styles.secondaryButton} onClick={() => navigate('/')}>로그인으로 돌아가기</button>
                <button style={styles.secondaryButton} onClick={() => navigate('/rooms')}>채팅방 목록으로</button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f5f5f5',
    },
    box: {
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        width: '320px',
        gap: '12px',
    },
    title: {
        margin: '0 0 8px 0',
        fontSize: '24px',
        color: '#333',
        textAlign: 'center',
    },
    input: {
        padding: '10px 14px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none',
    },
    primaryButton: {
        padding: '10px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#4f80ff',
        color: '#fff',
        fontSize: '14px',
        cursor: 'pointer',
        marginTop: '4px',
    },
    secondaryButton: {
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        backgroundColor: '#fff',
        color: '#555',
        fontSize: '14px',
        cursor: 'pointer',
    },
};

export default SignupPage;
