import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from '@/components/ui/input'

type TitleInputProps = {
    defaultValue?: string
    label?: string
    fieldData_Name?: string
}

export default function TitleInput({ label = "Title", fieldData_Name = "title", defaultValue = '' }: TitleInputProps) {
    return (
        <Field>
            <FieldLabel htmlFor={fieldData_Name}>{label}</FieldLabel>
            <Input
                id={fieldData_Name}
                name={fieldData_Name}
                defaultValue={defaultValue}
                required
                autoComplete="off"
                className="font-roboto"
            />
        </Field>
    )
}