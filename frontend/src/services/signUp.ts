import axios from "axios";

export const SignUpService = (body: any) => axios.post(`${process.env.REACT_APP_SERVER_HOST}/login/sign-up`, body)