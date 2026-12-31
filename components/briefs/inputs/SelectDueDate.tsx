import { Field, FieldLabel } from '@/components/ui/field'
import DatePicker from '@/components/duedate/DatePicker'

export default function SelectDueDate({ defaultValue }: { defaultValue?: string | Date }) {
    return (
        <Field>
            <FieldLabel>Due Date</FieldLabel>
            <DatePicker defaultValue={defaultValue} />
        </Field>
    )
}