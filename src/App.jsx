import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import RoomListPage from './pages/RoomListPage';
import ChatPage from './pages/ChatPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/rooms" element={<RoomListPage />} />
                <Route path="/chat/:roomId" element={<ChatPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
