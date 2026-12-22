import { Field, FieldLabel } from '@/components/ui/field'
import DatePicker from '../DatePicker'

export default function SelectDueDate() {
    return (
        <Field>
            <FieldLabel>Due Date</FieldLabel>
            <DatePicker />
        </Field>
    )
}