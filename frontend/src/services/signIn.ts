import axios from "axios";

export const SignInService = (body: any) => axios.post(`${process.env.REACT_APP_SERVER_HOST}/login/sign-in`, body)