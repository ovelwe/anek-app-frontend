<<<<<<< HEAD
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('ОШИБКА');
    }
    return context;
=======
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('ОШИБКА');
    }
    return context;
>>>>>>> 2492deae4a0212fef257663c7b5a19ec48123699
};