import React from 'react'
import { Separator } from '@/components/ui/separator'
import { FileCodeIcon, XIcon } from "lucide-react"
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentGroup,
    AttachmentMedia,
    AttachmentTitle,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"

const images = [
    {
        name: "workspace.png",
        meta: "PNG · 820 KB",
        src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
        alt: "Workspace",
    },
    {
        name: "desk-reference.jpg",
        meta: "JPG · 1.1 MB",
        src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80",
        alt: "Desk",
    },
    {
        name: "office-reference.jpg",
        meta: "JPG · 940 KB",
        src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
        alt: "Office",
    },
]

const docs = [

]

const links = [

]

export default function AssetTab() {
    return (
        <div className='space-y-4'>
            <h2>Assets:</h2>
            <Separator />
            <section>
                <Heading title='Images' />
                <AttachmentGroup>
                    {images.map((image) => (
                        <Attachment key={image.name} orientation="vertical">
                            <AttachmentMedia variant="image">
                                <img src={image.src} alt={image.alt} />
                            </AttachmentMedia>
                            <AttachmentContent>
                                <AttachmentTitle className='font-roboto'>{image.name}</AttachmentTitle>
                                <AttachmentDescription className='font-roboto'>{image.meta}</AttachmentDescription>
                            </AttachmentContent>
                        </Attachment>
                    ))}
                </AttachmentGroup>
                {images.length === 0 && <p>No images attached.</p>}
            </section>
            <Separator />
            <section>
                <Heading title='Documents' />
                <Attachment state="uploading" className="w-full">
                    <AttachmentMedia>
                        <Spinner />
                    </AttachmentMedia>
                    <AttachmentContent>
                        <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
                        <AttachmentDescription>Uploading · 64%</AttachmentDescription>
                    </AttachmentContent>
                    <AttachmentActions>
                        <AttachmentAction aria-label="Cancel upload">
                            <XIcon />
                        </AttachmentAction>
                    </AttachmentActions>
                </Attachment>
                <br />
                <Attachment className="w-full">
                    <AttachmentMedia>
                        <FileCodeIcon />
                    </AttachmentMedia>
                    <AttachmentContent>
                        <AttachmentTitle>message-renderer.tsx</AttachmentTitle>
                        <AttachmentDescription>TypeScript · 12 KB</AttachmentDescription>
                    </AttachmentContent>
                    <AttachmentActions>
                        <AttachmentAction aria-label="Remove message-renderer.tsx">
                            <XIcon />
                        </AttachmentAction>
                    </AttachmentActions>
                </Attachment>
            </section>
            <Separator />
            <section>
                <Heading title='Links' />
            </section>
        </div>
    )
}

function Heading({ title }: { title: string }) {
    return (
        <h3 className="underline underline-offset-2 pb-2">{title}</h3>
    )
}
