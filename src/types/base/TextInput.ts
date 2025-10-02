export const INPUT_TEXT_TYPE = {
    TEXT: 'text',
    EMAIL: 'email',
    PASSWORD: 'password'
} as const;

export type TextInputType = (typeof INPUT_TEXT_TYPE)[keyof typeof INPUT_TEXT_TYPE];

export type TextInputProps = {
    name: string;
    modelValue: string;
    type?: TextInputType;
    placeholder?: string;
    readonly?: boolean;
    disabled?: boolean;
    maxLength?: number;

};