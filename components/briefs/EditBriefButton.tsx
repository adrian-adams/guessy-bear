import { Button } from "../ui/button"
import { Pencil } from "lucide-react"
import { GetCurrentResource } from "@/lib/current-resource"
import { canCreateBrief } from "@/lib/role-permissions"

export default async function EditBriefButton() {
    const resource = await GetCurrentResource()
    const rolePermission = canCreateBrief(resource)

    return (
        <>
            {rolePermission &&
                <Button>
                    <Pencil />
                    Edit brief
                </Button>
            }
        </>
    )
}
