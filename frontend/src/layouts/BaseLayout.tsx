import { Snackbar, Stack } from "@mui/material"
import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../hooks";
import { clearError } from "../store/session";

export const BaseLayout = () => {
    const [snackbar, setSnackBar] = useState<any>({ open: false, message: '' });
    const error = useAppSelector(state => state.session.error)
    const dispatch = useAppDispatch()
    useEffect(() => {
        if (error) {
            console.log('error: ', error);
            setSnackBar({ open: true, message: error });
        }
    }, [error])
    const handleClose = () => {
        setSnackBar((p: any) => ({ ...p, open: false }));
        dispatch(clearError())
    }
    return (
        <Stack justifyContent={"center"} sx={{ width: "100vw", height: "100vh" }} alignItems={"center"}>
            <Outlet />
            <Snackbar
                open={snackbar?.open || false}
                sx={{
                    backgroundColor: 'red',
                    '& .MuiPaper-root': {
                        backgroundColor: 'red',
                    }
                }}
                onClose={handleClose}
                message={snackbar?.message}
                autoHideDuration={300000}
            />
        </Stack>
    )
}
