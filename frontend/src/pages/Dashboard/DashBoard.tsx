/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { Box, Button, Dialog, DialogTitle, Stack, TextField, Typography } from '@mui/material'
import { AccordionComponent, ListComponent } from '../../components'
import { getUserData, SignOutService } from '../../store/session/session.api'
import { socket } from '../../config';
import axios from 'axios'
// import { io } from 'socket.io-client';
// const url = 'ws://localhost:8080';

const DashBoard = () => {
    // const userId = sessionStorage.getItem('user') || ""
    const user = useAppSelector(state => state.session.user)
    console.log('user: ', user);
    const [open, setOpen] = useState(false)
    const [otp, setOtp] = useState('')
    const dispatch = useAppDispatch()

    const handleOtpSubmit = () => {
        setOpen(false)
        setOtp('');
        socket.emit('otp-submit', { userId: user.uuid, otp })
    }

    const Logout = async () => {
        try {
            dispatch(SignOutService())
        } catch (error) {
            console.log('error: ', error);
        }
    }
    const handleSession = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/sessions`, { withCredentials: true })
            console.log('response: ', response);
        } catch (error) {
        }
    }
    useEffect(() => {
        dispatch(getUserData(user.uuid))
        socket.emit('user-join', JSON.stringify({ userId: user.uuid }))
        socket.on('otp-verify', (data) => {
            setOpen(true)
        });
        return () => {
            socket.emit("disconnected", JSON.stringify({ userId: user.uuid }));
            socket.off("otp-verify")
        }
    }, [])

    return (
        <Stack width={"100%"} height={"100%"} alignItems={"center"}>
            <Button color="warning" variant="contained" sx={{ position: "absolute", top: "10px", right: "10px" }} onClick={Logout}>
                Logout
            </Button>
            <Button onClick={handleSession}>session</Button>
            <Typography variant={"h4"}>Welcome {user?.name}</Typography>
            <Typography variant={"h6"}>Your email is {user?.email}</Typography>
            <AccordionComponent title='Session List'>
                <ListComponent items={user?.sessions} />
            </AccordionComponent>
            <Button variant="contained" onClick={() => setOpen(true)} color="primary" sx={{ marginTop: "10px" }}>open</Button>
            <Dialog open={open} >
                <Box sx={{ padding: "10px" }}>
                    <DialogTitle>Enter the Otp Shown on login page</DialogTitle>
                    <TextField
                        value={otp}
                        label="OTP"
                        variant="outlined"
                        onChange={(e) => setOtp(e.target.value)}
                        fullWidth
                    />
                    <Button variant="contained" onClick={handleOtpSubmit} color="primary" sx={{ marginTop: "10px" }}>Submit</Button>
                </Box>
            </Dialog>
        </Stack>
    )
}

export default DashBoard