import { useState } from 'react'
import { FormComponent } from '../../components';
import { Snackbar, Stack, Typography } from '@mui/material';
import { SignupForm } from "../../libs"
import { useNavigate } from 'react-router-dom';
import { SignUpService } from '../../services/signUp';

const Signup = () => {
    const [form, setForm] = useState<undefined | KeyValueObjectType>(undefined)
    const [snackbar, setSnackBar] = useState<any>(false)
    const navigate = useNavigate()
    const HandleSignup = async (datat_obj: KeyValueObjectType) => {
        console.log("Function not implementated");
        setForm(datat_obj)
        try {
            const { data } = await SignUpService(datat_obj)
            console.log('data: ', data);
        } catch (error: any) {
            console.log('error: ', error);
            setSnackBar({ message: error.response.data.message || error.response.data.error, open: true })
        }
    }

    return (
        <Stack width={350} alignItems={"center"} sx={{ border: '1px solid black', borderRadius: '10px', padding: '1rem' }} gap={2}>
            <Typography>Sign up</Typography>
            <FormComponent FormData={form} FormField={SignupForm} SetFormData={HandleSignup} SubmitButtonText={"Login"} />
            <Typography variant='body2'>Already have an account? <span style={{ color: "blue" }} onClick={() => navigate('/login')}>Login Here</span></Typography>
            <Snackbar
                open={snackbar?.open || false}
                sx={{
                    backgroundColor: 'red',
                    '& .MuiPaper-root': {
                        backgroundColor: 'red',
                    }
                }}

                onClose={() => setSnackBar((p: any) => ({ ...p, open: false }))}
                message={snackbar?.message}
                autoHideDuration={300000}
            />
        </Stack >
    )
}

export default Signup