import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import Image from 'next/image'
import noPicUser from '@/public/guessy-bear/jobs/user.png'
import { Mail, Phone, Briefcase, IdCardLanyard } from 'lucide-react'
import { type Resource } from "@/lib/types"

type ProfileToolTiProps = Pick<Resource, 'id' | 'picture' | 'firstName' | 'lastName' | 'position' | 'email' | 'phone'>

export default function ProfileToolTip({ ...props }: ProfileToolTiProps) {
    return (
        <Tooltip key={props.id}>
            <TooltipTrigger className='outline-4 outline-accent rounded-full hover:outline-accent-foreground overflow-hidden transition ease-in'>
                <Image
                    src={props.picture ?? noPicUser}
                    alt={`${props.firstName} ${props.lastName}`}
                    width={40}
                    height={40}
                    className='object-cover'
                    placeholder='blur'
                    blurDataURL={props.picture ?? ''}
                />
            </TooltipTrigger>
            <TooltipContent>
                <div className='jobPage'>
                    <p><IdCardLanyard size={14} />{props.firstName} {props.lastName}</p>
                    <p><Briefcase size={14} />{props.position}</p>
                    <p>
                        <Mail size={14} />
                        <a href={`mailto:${props.email}`} target="_blank" className='underline underline-4'>
                            {props.email}
                        </a>
                    </p>
                    <p><Phone size={14} />{props.phone}</p>
                </div>
            </TooltipContent>
        </Tooltip>
    )
}
