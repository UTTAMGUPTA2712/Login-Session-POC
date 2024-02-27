import { useState } from 'react'
import { FormComponent } from '../../components';
import { Stack, Typography } from '@mui/material';
import { SignupForm } from "../../libs"
import { useNavigate } from 'react-router-dom';
// import { SignUpService } from '../../services/signUp';
import { useAppDispatch } from '../../hooks';
import { SignUpService } from '../../store/session/session.api';

const Signup = () => {
    const [form, setForm] = useState<undefined | KeyValueObjectType>(undefined)
    const navigate = useNavigate()
    const dispatch = useAppDispatch();
    const HandleSignup = async (datat_obj: KeyValueObjectType) => {
        console.log("Function not implementated");
        setForm(datat_obj)
        dispatch(SignUpService(datat_obj))
    }

    return (
        <Stack width={350} alignItems={"center"} sx={{ border: '1px solid black', borderRadius: '10px', padding: '1rem' }} gap={2}>
            <Typography>Sign up</Typography>
            <FormComponent FormData={form} FormField={SignupForm} SetFormData={HandleSignup} SubmitButtonText={"Login"} />
            <Typography variant='body2'>Already have an account? <span style={{ color: "blue" }} onClick={() => navigate('/login')}>Login Here</span></Typography>

        </Stack >
    )
}

export default Signup