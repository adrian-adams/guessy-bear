import { Field, FieldLabel } from '@/components/ui/field'
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup,
    SelectLabel,
    SelectItem
} from '@/components/ui/select'

type SelectAccount = {
    id: number
    name: string
}

type SelectAccountProps = {
    data: SelectAccount[]
    label?: string
    formData_Name?: string
    defaultValue?: number
}

export default function SelectAccountInput({ data, label = 'Account', formData_Name = 'customerId', defaultValue }: SelectAccountProps) {

    return (
        <Field>
            <FieldLabel htmlFor={formData_Name}>{label}</FieldLabel>
            <Select
                name={formData_Name}
                defaultValue={defaultValue ? String(defaultValue) : undefined}
                required
            >
                <SelectTrigger className="w-full font-roboto" id={formData_Name}>
                    <SelectValue placeholder="Select an account" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel className="font-roboto">{label}</SelectLabel>
                        {data.map(acc => (
                            <SelectItem key={acc.id} value={String(acc.id)} className="font-roboto">
                                {acc.name}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </Field>
    )
}