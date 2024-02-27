import { Box, IconButton, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { DialogComponent, FormComponent } from '../../components'
import { LoginForm } from "../../libs"
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../hooks'
import { SignInService } from '../../store/session/session.api'
import { socket } from '../../config';
import { setSession } from '../../store/session'
import { CopyAll } from '@mui/icons-material'

const Login = () => {
    const [form, setForm] = useState<undefined | KeyValueObjectType>(undefined)
    const navigate = useNavigate()
    // const [snackbar, setSnackBar] = useState<any>(false)
    const [dialog, setDialog] = useState({ open: false, title: '', otp: "" })
    const CloseDialog = () => setDialog(pre => ({ ...pre, open: false }))
    const dispatch = useAppDispatch()
    const HandleLogin = async (data_obj: KeyValueObjectType) => {
        setForm(data_obj)
        dispatch(SignInService(data_obj))
    }

    useEffect(() => {
        socket.on("login-success", (data: any) => {
            console.log('data: ', data);
            dispatch(setSession(JSON.parse(data)));
        })
        socket.on("otp-show", (data: any) => {
            console.log('data: ', data);
            setDialog({ open: true, title: "OTP", otp: data.otp });
        });
        return () => {
            socket.off("login-success");
        }
    }, [])

    return (
        <>
            <Stack width={350} alignItems={"center"} sx={{ border: '1px solid black', borderRadius: '10px', padding: '1rem' }} gap={2}>
                <Typography>
                    Login
                </Typography>
                <FormComponent FormData={form} FormField={LoginForm} SetFormData={HandleLogin} SubmitButtonText={"Login"} />
                <Typography variant='body2'>New Here? <span style={{ color: "blue" }} onClick={() => navigate('/signup')}>Create an account here</span></Typography>
            </Stack>
            <DialogComponent open={dialog.open} onClose={CloseDialog} title={dialog.title} >
                <Typography>Enter this OTP on your another device</Typography>
                <Stack direction={"row"} justifyContent={"space-between"} alignItems={"center"} sx={{ backgroundColor: "lightgrey", padding: "8px", borderRadius: "5px" }}>
                    <Typography >{dialog.otp}</Typography>
                    <IconButton onClick={() => navigator.clipboard.writeText(dialog.otp)} ><CopyAll /></IconButton>
                </Stack>
            </DialogComponent>
        </>
    )
}

export default Login