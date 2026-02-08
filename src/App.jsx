import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import { useAuth } from './hooks/useAuth';
import { useJokes } from './hooks/useJokes';
import AuthModal from './components/AuthModal';
import ChatSidebar from './components/ChatSidebar.jsx';

function App() {
    const { user, logout, isAuthenticated } = useAuth();
    const { joke, loading, fetchRandom, postComment, postJoke } = useJokes();

    const [commentText, setCommentText] = useState('');
    const [newJokeText, setNewJokeText] = useState('');
    const [isAuthModalOpen, setAuthModalOpen] = useState(false);
    const [isAddModalOpen, setAddModalOpen] = useState(false);

    const [addedComments, setAddedComments] = useState([]);

    useEffect(() => {
        fetchRandom();
    }, [fetchRandom]);

    useEffect(() => {
        setAddedComments([]);
    }, [joke?.id]);

    const allComments = [...(joke?.comments || []), ...addedComments];

    const handleSendComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            await postComment(joke?.id, commentText);
            const newComment = {
                author_username: user?.username || 'Я',
                text: commentText
            };
            setAddedComments(prev => [...prev, newComment]);
            setCommentText('');
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddJoke = async (e) => {
        e.preventDefault();
        if (!newJokeText.trim()) return;
        try {
            await postJoke(newJokeText);
            setNewJokeText('');
            setAddModalOpen(false);
            await fetchRandom();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="layout-wrapper">
            <div className="app-container">
                <header className="header">
                    <h1 className="logo">Anek<span className="dot">.</span>App</h1>
                    {isAuthenticated ? (
                        <div className="user-badge">
                            <span>{user?.username}</span>
                            <button className="logout-mini" onClick={logout}>Выход</button>
                        </div>
                    ) : (
                        <button className="next-btn" onClick={() => setAuthModalOpen(true)}>Войти</button>
                    )}
                </header>

                <main className="joke-section">
                    <div className="joke-card">
                        {loading ? (
                            <p className="joke-content">Загрузка...</p>
                        ) : (
                            <>
                                <p className="joke-content">{joke?.content || "Шуток нет"}</p>
                                <div className="joke-footer">
                                    <span className="author-name">@{joke?.author || "system"}</span>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="controls-center">
                        <button className="btn-main" onClick={fetchRandom} disabled={loading}>
                            {loading ? "..." : "СЛЕДУЮЩИй АНЕКДОТ"}
                        </button>
                    </div>
                </main>

                <section className="comments-section">
                    <h3 className="section-title">Обсуждение</h3>
                    <div className="comments-list custom-scroll">
                        {allComments.length > 0 ? (
                            allComments.map((c, i) => (
                                <div key={i} className="comment-bubble">
                                    <span className="comment-user">{c.author_username}</span>
                                    <p className="comment-text">{c.text}</p>
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">Тишина...</div>
                        )}
                    </div>

                    {isAuthenticated ? (
                        <form className="comment-form" onSubmit={handleSendComment}>
                            <input
                                className="modern-input"
                                placeholder="Написать ответ..."
                                value={commentText}
                                onChange={e => setCommentText(e.target.value)}
                            />
                            <button type="submit" className="send-btn">➜</button>
                        </form>
                    ) : (
                        <button className="auth-trigger-btn" onClick={() => setAuthModalOpen(true)}>
                            Войдите, чтобы оставить коммент
                        </button>
                    )}
                </section>

                <footer className="footer-actions">
                    <button
                        className="add-joke-trigger"
                        onClick={() => isAuthenticated ? setAddModalOpen(true) : setAuthModalOpen(true)}
                    >
                        <span className="plus">+</span> Написать анекдот
                    </button>
                </footer>

                {isAddModalOpen && (
                    <div className="auth-overlay" onClick={() => setAddModalOpen(false)}>
                        <div className="auth-modal" onClick={e => e.stopPropagation()}>
                            <h2 className="logo">НОВЫЙ <span className="dot">АНЕКДОТ</span></h2>
                            <form onSubmit={handleAddJoke} className="modal-form">
                                <textarea
                                    className="modern-input textarea-joke"
                                    placeholder="Расскажи что-нибудь смешное..."
                                    value={newJokeText}
                                    onChange={e => setNewJokeText(e.target.value)}
                                    required
                                />
                                <button type="submit" className="btn-main">ОПУБЛИКОВАТЬ</button>
                            </form>
                            <button className="add-joke-btn" onClick={() => setAddModalOpen(false)}>Отмена</button>
                        </div>
                    </div>
                )}
                {isAuthModalOpen && <AuthModal onClose={() => setAuthModalOpen(false)} />}
            </div>

            <aside className="sidebar-chat">
                <ChatSidebar isAuthenticated={isAuthenticated} user={user} />
            </aside>
        </div>
    );
}

export default App;