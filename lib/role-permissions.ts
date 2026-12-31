import { type Role, Position } from "@/app/generated/prisma/enums"

export function canCreateBrief(resource: {
    role: Role,
    position: Position | null
} | null) {
    return (
        resource?.role === "Admin" ||
        resource?.position === "ProjectManager" ||
        resource?.position === "Administrator"
    )
}

export const userPositions: Record<Position, string> = {
    Administrator: "Administrator",
    Analytics: "Analytics",
    Designer: "Designer",
    Developer: "Developer",
    CopyWriter: "Copywriter",
    ProjectManager: "Project Manager",
    SocialMedia: "Social Media"
}