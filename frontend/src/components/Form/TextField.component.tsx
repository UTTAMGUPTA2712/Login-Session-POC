import { TextField } from '@mui/material'
import React, { ChangeEvent, Fragment, memo, useState } from 'react'
interface TextFieldProps extends FormFieldType {
    data: string,
    validate: boolean,
    onChange: (key: string, value: string) => void
}

export const TextFieldComponent = memo((props: TextFieldProps) => {
    const { label, obj_key, validate, emptyError, validateError, type, regex, onChange, data } = props;
    const [error, setError] = useState("")
    const regEx = new RegExp(regex || '')

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const data = e.target.value;
        if (!data) setError(emptyError || "");
        else if (regex && !regEx.test(data)) setError(validateError || '');
        else setError('')
        onChange(obj_key, data)
    }

    return (
        <TextField
            fullWidth
            value={data}
            onChange={handleChange}
            label={label}
            type={type}
            error={validate && !!error}
            helperText={validate && error}
        />
    )
})
