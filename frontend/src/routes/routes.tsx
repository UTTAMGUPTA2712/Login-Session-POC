import { Navigate } from 'react-router-dom';
import { BaseLayout } from '../layouts';

import DashBoard from '../pages/Dashboard/DashBoard';
import Login from '../pages/Login/Login';
import Signup from '../pages/Signup/Signup';

export const routes = (isLoggedIn: boolean) => [
    {
        path: '',
        element: !isLoggedIn ? <BaseLayout /> : <Navigate to="/dashboard" />,
        children: [
            {
                path: '/',
                element: <Navigate to="login" replace />
            },
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'signup',
                element: <Signup />
            },
        ]
    },
    {
        path: 'dashboard',
        element: isLoggedIn ? <BaseLayout /> : <Navigate to="/login" />,
        children: [
            {
                path: '',
                element: <DashBoard />
            },
        ]
    }
];
