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
import { resources } from "@/lib/test-data/resources"
import { Field, FieldLabel } from '@/components/ui/field'

type Resource = (typeof resources)[number]

const sortedResources = [...resources].sort((a, b) => a.firstName.localeCompare(b.firstName))

export default function SelectResourceInput() {
    const anchor = useComboboxAnchor()

    return (
        <Field>
            <FieldLabel htmlFor="resourceIds">Resources</FieldLabel>
            <Combobox
                multiple
                autoHighlight
                required
                name="resourceIds"
                items={sortedResources}
                itemToStringLabel={(resource: Resource) => `${resource.firstName} ${resource.lastName}`}
                itemToStringValue={(resource: Resource) => String(resource.id)}
            >
                <ComboboxChips ref={anchor} className="w-full font-roboto">
                    <ComboboxValue>
                        {(selected: Resource[]) => (
                            <>
                                {selected.map(resource => (
                                    <ComboboxChip key={resource.id} className="font-roboto">{resource.firstName} {resource.lastName}</ComboboxChip>
                                ))}
                                <ComboboxChipsInput id="resourceIds" />
                            </>
                        )}
                    </ComboboxValue>
                </ComboboxChips>
                <ComboboxContent anchor={anchor}>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList className='h-full overflow-y-scroll'>
                        {(resource: Resource) => (
                            <ComboboxItem key={resource.id} value={resource} className="font-roboto">
                                {resource.firstName} {resource.lastName} - <span className="text-[0.75rem] text-gray-500">{resource.position}</span>
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </Field >
    )
}
