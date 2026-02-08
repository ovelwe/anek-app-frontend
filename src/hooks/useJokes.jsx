<<<<<<< HEAD
import { useState, useCallback } from 'react';
import { api } from '../api/client';

export const useJokes = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchRandom = useCallback(async () => {
        setLoading(true);
        try {
            const data = await api('/joke/random');
            setJoke(data);
            return data;
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const postJoke = async (text) => {
        const res = await api('/joke/add', {
            method: 'POST',
            body: { content: text }
        });
        await fetchRandom();
        return res;
    };

    const postComment = async (jokeId, text) => {
        return await api(`/joke/${jokeId}/comment`, {
            method: 'POST',
            body: { text }
        });
    };

    return { joke, loading, fetchRandom, postJoke, postComment };
=======
import { useState, useCallback } from 'react';
import { api } from '../api/client';

export const useJokes = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchRandom = useCallback(async () => {
        setLoading(true);
        try {
            const data = await api('/joke/random');
            setJoke(data);
            return data;
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const postJoke = async (text) => {
        const res = await api('/joke/add', {
            method: 'POST',
            body: { content: text }
        });
        await fetchRandom();
        return res;
    };

    const postComment = async (jokeId, text) => {
        return await api(`/joke/${jokeId}/comment`, {
            method: 'POST',
            body: { text }
        });
    };

    return { joke, loading, fetchRandom, postJoke, postComment };
>>>>>>> 2492deae4a0212fef257663c7b5a19ec48123699
};