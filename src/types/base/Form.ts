export interface FormContext {
    registerField: (name: string) => void
    updateValue: (name: string, value: string) => void
    errors: Record<string, string | null>
}

export type FormFieldValidatorFn = (value: string) => string | null