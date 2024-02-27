interface FormFieldType {
    type: string,
    obj_key: string,
    label: string,
    regex?: RegExp,
    emptyError?: string,
    validateError?: string
}

interface KeyValueObjectType {
    [key: string]: string
}