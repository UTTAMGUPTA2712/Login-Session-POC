import axios from "axios";

export const SignOutService = () => axios.get(`${process.env.REACT_APP_SERVER_HOST}/login/sign-out`)