import { createAsyncThunk } from '@reduxjs/toolkit';
import axios, { AxiosError } from 'axios';
import { socket } from '../../config';

const API_HOST = process.env.REACT_APP_SERVER_HOST || 'http://localhost:8080';

export const getUserData = createAsyncThunk('getUserData', async (id: string) => {
    console.log('getUserData: ',);
    const res = await axios.get(`${API_HOST}/user/${id}`, { withCredentials: true });
    const data = await res.data;
    return data;
});

export const SignInService = createAsyncThunk('SignInService', async (body: any, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${API_HOST}/login/sign-in`, body, { withCredentials: true });
        const data = await res.data;
        return data;
    } catch (error: any) {
        console.log('error: ', error);
        if (error?.response?.status === 409) {
            socket.emit('login', JSON.stringify({ userId: error.response.data.access_token.slice(0, -2) }));
            return rejectWithValue("Please enter the OTP sent to your email")
        }
        return rejectWithValue(error?.response?.data?.error);
    }
});

export const SignOutService = createAsyncThunk('SignOutService', async () => {
    const res = await axios.get(`${API_HOST}/login/sign-out`, { withCredentials: true });
    const data = await res.data;
    return data;
});

export const SignUpService = createAsyncThunk('SignUpService', async (body: any, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${API_HOST}/login/sign-up`, body, { withCredentials: true });
        const data = await res.data;
        return data;
    } catch (error: any) {
        console.log('error: ', error);
        return rejectWithValue(error?.response?.data?.error);
    }
});