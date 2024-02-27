import { createSlice } from '@reduxjs/toolkit';
import { SignInService, SignOutService, SignUpService, getUserData } from "./session.api"
import { clear } from 'console';

interface SessionType {
    session: null,
    user: any,
    isLoggedIn: boolean,
    isLoading: boolean,
    error?: any
}

const initialState: SessionType = {
    session: null,
    user: sessionStorage.getItem('user') ? JSON.parse(sessionStorage.getItem('user') || '') : null,
    isLoggedIn: !!sessionStorage.getItem('user') || false,
    isLoading: false,
    error: null
};

export const sessionSlice = createSlice({
    name: 'session',
    initialState,
    reducers: {
        setSession: (state, action) => {
            state.user = action.payload;
            state.isLoggedIn = true;
            sessionStorage.setItem('user', JSON.stringify(action.payload));
            state.session = action.payload;
        },
        clearSession: () => initialState,
        clearError: (state) => {
            state.error = null;
        }
    },

    extraReducers(builder) {
        builder.addCase(getUserData.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(getUserData.fulfilled, (state: any, action) => {
            state.isLoading = false;
            state.error = null;
            state.user = action.payload;
        });
        builder.addCase(getUserData.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        builder.addCase(SignInService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(SignInService.fulfilled, (state: any, action) => {
            state.isLoading = false;
            state.error = null;
            state.user = action.payload;
            state.isLoggedIn = true;
            sessionStorage.setItem('user', JSON.stringify(action.payload));
        });
        builder.addCase(SignInService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        builder.addCase(SignOutService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        })
        builder.addCase(SignOutService.fulfilled, (state: any) => {
            state.isLoading = false;
            state.error = null;
            state.isLoggedIn = false;
            state.user = null;
            sessionStorage.removeItem('user');
        });
        builder.addCase(SignOutService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        builder.addCase(SignUpService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(SignUpService.fulfilled, (state: any, action) => {
            state.isLoading = false;
            state.error = null;
        });
        builder.addCase(SignUpService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
    },
});

export const { clearSession, setSession, clearError } = sessionSlice.actions;
export default sessionSlice.reducer;
