import { Fragment, useCallback, useState } from "react"
import { TextFieldComponent } from "./TextField.component"
import { Button } from "@mui/material"

interface FormComponentPropstype {
    FormData?: KeyValueObjectType,
    FormField: FormFieldType[],
    SetFormData: (data: KeyValueObjectType) => void,
    SubmitButtonText: string
}
export const FormComponent = (props: FormComponentPropstype) => {
    const { FormData, FormField, SubmitButtonText, SetFormData } = props
    const [form, setForm] = useState<KeyValueObjectType | undefined>(FormData)
    const [validate, setValidate] = useState(false)

    const HandleFormChange = useCallback((key: string, value: string) => {
        setForm(p => ({ ...p, [key]: value }))
    }, [])

    const HandleFormSubmit = () => {
        setValidate(true);
        if (form) SetFormData(form);
    }

    return (
        <>
            {
                FormField.map((field) =>
                    <Fragment key={field.obj_key}>
                        <TextFieldComponent {...field} validate={validate} onChange={HandleFormChange} data={form?.[field.obj_key] || ''} />
                    </Fragment>
                )
            }
            <Button fullWidth variant="contained" onClick={HandleFormSubmit}>{SubmitButtonText}</Button>
        </>
    )
}
