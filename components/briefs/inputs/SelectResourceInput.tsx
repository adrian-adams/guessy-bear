'use client'

import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxItem,
    ComboboxList,
    ComboboxValue,
    useComboboxAnchor,
} from "@/components/ui/combobox"
import { Field, FieldLabel } from '@/components/ui/field'
import { type ResourceOption } from '@/lib/queries/resources'
import { userPositions } from "@/lib/role-permissions"

type SelectResourceProps = {
    data: ResourceOption[]
    label?: string
    formData_Name?: string
    defaultIds?: number[]
}

export default function SelectResourceInput({
    data,
    label = 'Resources',
    formData_Name = 'resourceIds',
    defaultIds = []
}: SelectResourceProps) {
    const anchor = useComboboxAnchor()

    return (
        <Field>
            <FieldLabel htmlFor={formData_Name}>{label}</FieldLabel>
            <Combobox
                multiple
                autoHighlight
                required
                defaultValue={data.filter(res => defaultIds.includes(res.id))}
                name={formData_Name}
                items={data}
                itemToStringLabel={(res: ResourceOption) => `${res.firstName} ${res.lastName}`}
                itemToStringValue={(res: ResourceOption) => String(res.id)}
            >
                <ComboboxChips ref={anchor} className="w-full font-roboto">
                    <ComboboxValue>
                        {(selected: ResourceOption[]) => (
                            <>
                                {selected.map(res => (
                                    <ComboboxChip key={res.id} className="font-roboto">{res.firstName} {res.lastName}</ComboboxChip>
                                ))}
                                <ComboboxChipsInput id={formData_Name} />
                            </>
                        )}
                    </ComboboxValue>
                </ComboboxChips>
                <ComboboxContent anchor={anchor}>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList className='h-full overflow-y-scroll'>
                        {(res: ResourceOption) => (
                            <ComboboxItem key={res.id} value={res} className="font-roboto">
                                {res.firstName} {res.lastName} - <span className="text-[0.75rem] text-gray-500">{res.position ? userPositions[res.position] : 'No position available'}</span>
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </Field >
    )
}
