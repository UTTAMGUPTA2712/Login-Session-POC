/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { Button, Stack, TextField, Typography } from '@mui/material'
import { AccordionComponent, DialogComponent, ListComponent } from '../../components'
import { getUserData, SignOutService } from '../../store/session/session.api'
import { socket } from '../../config';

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
        dispatch(SignOutService())
    }

    useEffect(() => {
        dispatch(getUserData(user.uuid))
        socket.emit('user-join', JSON.stringify({ userId: user.uuid }))
        socket.on('otp-verify', () => {
            setOpen(true)
        });
    }, [])

    return (
        <Stack width={"100%"} height={"100%"} alignItems={"center"}>
            <Button color="warning" variant="contained" sx={{ position: "absolute", top: "10px", right: "10px" }} onClick={Logout}>
                Logout
            </Button>
            {/* <Button onClick={handleSession}>session</Button> */}
            <Typography variant={"h4"}>Welcome {user?.name}</Typography>
            <Typography variant={"h6"}>Your email is {user?.email}</Typography>
            <AccordionComponent title='Session List'>
                <ListComponent items={user?.sessions} />
            </AccordionComponent>
            <Button variant="contained" onClick={() => setOpen(true)} color="primary" sx={{ marginTop: "10px" }}>open</Button>
            <DialogComponent open={open} onClose={() => setOpen(false)} title="Enter the Otp Shown on login page">
                <TextField
                    value={otp}
                    label="OTP"
                    variant="outlined"
                    onChange={(e) => setOtp(e.target.value)}
                    fullWidth
                />
                <Button variant="contained" onClick={handleOtpSubmit} color="primary" sx={{ marginTop: "10px" }}>Submit</Button>
            </DialogComponent>
        </Stack>
    )
}

export default DashBoard