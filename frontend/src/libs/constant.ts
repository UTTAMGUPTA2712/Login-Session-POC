export const LoginForm = [
    {
        type: "text",
        obj_key: "email",
        label: "Enter Email",
        regex: /^\S+@\S+\.\S+$/,
        emptyError: "Email cannot be empty",
        validateError: "Email is Invalid"
    },
    {
        type: "text",
        obj_key: "password",
        label: "Enter Password",
        regEx: /^\w{8,}$/,
        emptyError: "Password cannot be empty",
        validateError: "Password must be at least 8 character long"
    }
]

export const SignupForm = [
    {
        type: "text",
        obj_key: "name",
        label: "Enter Name",
        emptyError: "Name cannot be empty",
    },
    {
        type: "text",
        obj_key: "email",
        label: "Enter Email",
        regex: /^\S+@\S+\.\S+$/,
        emptyError: "Email cannot be empty",
        validateError: "Email is Invalid"
    },
    {
        type: "text",
        obj_key: "password",
        label: "Enter Password",
        regEx: /^\w{8,}$/,
        emptyError: "Password cannot be empty",
        validateError: "Password must be at least 8 character long"
    },
    {
        type: "text",
        obj_key: "repassword",
        label: "Re Enter Password",
        regEx: /^\w{8,}$/,
        emptyError: "Password cannot be empty",
        validateError: "Password must be at least 8 character long"
    }
]