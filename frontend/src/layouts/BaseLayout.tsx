import { Stack } from "@mui/material"
import { Outlet } from "react-router-dom"

export const BaseLayout = () => {
    return (
        <Stack justifyContent={"center"} sx={{ width: "100vw", height: "100vh" }} alignItems={"center"}>
            <Outlet />
        </Stack>
    )
}
