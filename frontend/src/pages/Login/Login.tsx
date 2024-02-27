import { Snackbar, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { FormComponent } from '../../components'
import { LoginForm } from "../../libs"
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../hooks'
import { SignInService } from '../../store/session/session.api'
import { socket } from '../../config';
import { setSession } from '../../store/session'

const Login = () => {
    const [form, setForm] = useState<undefined | KeyValueObjectType>(undefined)
    const navigate = useNavigate()
    const [snackbar, setSnackBar] = useState<any>(false)
    const dispatch = useAppDispatch()
    const HandleLogin = async (data_obj: KeyValueObjectType) => {
        setForm(data_obj)
        try {
            dispatch(SignInService(data_obj))
        } catch (error: any) {
            console.log('error: ', error);
            if (error?.response?.status === 409) socket.emit('login', JSON.stringify({ email: data_obj?.email }));
            setSnackBar({ message: error?.response?.data?.message || error?.response?.data?.error, open: true })
        }
    }

    useEffect(() => {
        // socket.emit("user-join", JSON.stringify({ userId: sessionStorage.getItem('user') }));
        socket.on("login-success", (data: any) => {
            console.log('data: ', data);
            dispatch(setSession(JSON.parse(data)));
        })
        return () => {
            socket.off("login-success");
        }
    }, [])

    return (
        <Stack width={350} alignItems={"center"} sx={{ border: '1px solid black', borderRadius: '10px', padding: '1rem' }} gap={2}>
            <Typography>
                Login
            </Typography>
            <FormComponent FormData={form} FormField={LoginForm} SetFormData={HandleLogin} SubmitButtonText={"Login"} />
            <Typography variant='body2'>New Here? <span style={{ color: "blue" }} onClick={() => navigate('/signup')}>Create an account here</span></Typography>
            <Snackbar
                open={snackbar?.open || false}
                onClose={() => setSnackBar((p: any) => ({ ...p, open: false }))}
                message={snackbar?.message}
                autoHideDuration={3000}
            />
        </Stack>
    )
}

export default Login