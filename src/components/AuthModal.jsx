<<<<<<< HEAD
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../api/client';

const AuthModal = ({ onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login: authLogin } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isLogin ? '/login' : '/register';
        try {
            const data = await api(endpoint, {
                method: 'POST',
                body: { username, password }
            });
            if (isLogin) {
                authLogin(null, data.username);
                onClose();
            } else {
                setIsLogin(true);
            }
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="auth-overlay">
            <div className="auth-modal">
                <h2 className="logo">{isLogin ? 'ВХОД' : 'РЕГИСТРАЦИЯ'}</h2>
                <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:'15px'}}>
                    <input className="modern-input" placeholder="Логин" value={username} onChange={e => setUsername(e.target.value)} />
                    <input className="modern-input" type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} />
                    <button type="submit" className="next-btn" style={{width:'100%'}}>{isLogin ? 'ВОЙТИ' : 'СОЗДАТЬ'}</button>
                </form>
                <button className="add-joke-btn" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
                </button>
                <button className="logout-mini" onClick={onClose}>Закрыть</button>
            </div>
        </div>
    );
};

=======
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../api/client';

const AuthModal = ({ onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login: authLogin } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isLogin ? '/login' : '/register';
        try {
            const data = await api(endpoint, {
                method: 'POST',
                body: { username, password }
            });
            if (isLogin) {
                authLogin(null, data.username);
                onClose();
            } else {
                setIsLogin(true);
            }
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="auth-overlay">
            <div className="auth-modal">
                <h2 className="logo">{isLogin ? 'ВХОД' : 'РЕГИСТРАЦИЯ'}</h2>
                <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:'15px'}}>
                    <input className="modern-input" placeholder="Логин" value={username} onChange={e => setUsername(e.target.value)} />
                    <input className="modern-input" type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} />
                    <button type="submit" className="next-btn" style={{width:'100%'}}>{isLogin ? 'ВОЙТИ' : 'СОЗДАТЬ'}</button>
                </form>
                <button className="add-joke-btn" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
                </button>
                <button className="logout-mini" onClick={onClose}>Закрыть</button>
            </div>
        </div>
    );
};

>>>>>>> 2492deae4a0212fef257663c7b5a19ec48123699
export default AuthModal;