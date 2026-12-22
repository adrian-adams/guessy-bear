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
import { customers } from '@/lib/test-data/customers'

const sortedAccounts = [...customers].sort((a, b) => a.name.localeCompare(b.name))

export default function SelectAccountInput() {
    return (
        <Field>
            <FieldLabel htmlFor="accountId">Account</FieldLabel>
            <Select name='accountId' required>
                <SelectTrigger className="w-full font-roboto">
                    <SelectValue placeholder="Select an account" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel className="font-roboto">Accounts</SelectLabel>
                        {sortedAccounts.map(acc => (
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