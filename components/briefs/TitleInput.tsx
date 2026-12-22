import { Field, FieldLabel } from "../ui/field"
import { Input } from '../ui/input'

export default function TitleInput() {
    return (
        <Field>
            <FieldLabel htmlFor="title">Title</FieldLabel>
            <Input id="title" name="title" required autoComplete="off" className="font-roboto" />
        </Field>
    )
}