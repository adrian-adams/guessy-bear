import * as T from '@/components/ui/table'
import BriefContent from '../briefs/BriefContent';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import Image from 'next/image'
import noPicUser from '@/public/guessy-bear/jobs/user.png'
import { Mail, Phone, Briefcase, IdCardLanyard } from 'lucide-react'
import { type JobWithRelations } from '@/lib/types';
import DueDate from '../DueDate';
import ProfileToolTip from '../ProfileToolTip';

type BriefTabProps =
    Pick<JobWithRelations,
        'title' |
        'customer' |
        'createdBy' |
        'createdAt' |
        'dueDate' |
        'resources' |
        'brief'
    >

export default function BriefTab({ title, customer, createdBy, createdAt, dueDate, brief, resources }: BriefTabProps) {

    return (
        <div className='flex flex-col gap-4'>
            <section className='flex flex-row items-center justify-between'>
                <h2 className='pb-1'>Job Details:</h2>
                <div className='flex flex-wrap gap-4'>
                    {resources?.map(res => (
                        <ProfileToolTip key={res.id} {...res} />
                    ))}
                </div>
            </section>
            <section className='space-y-2'>
                <T.Table>
                    <T.TableHeader>
                        <T.TableRow className='font-roboto'>
                            <T.TableHead>Title</T.TableHead>
                            <T.TableHead>Account</T.TableHead>
                            <T.TableHead>Account Manager</T.TableHead>
                            <T.TableHead>Created At</T.TableHead>
                            <T.TableHead>Due Date</T.TableHead>
                        </T.TableRow>
                    </T.TableHeader>
                    <T.TableBody>
                        <T.TableRow className='font-roboto'>
                            <T.TableCell className="font-bold">{title}</T.TableCell>
                            <T.TableCell>{customer.name}</T.TableCell>
                            <T.TableCell>{createdBy.firstName} {createdBy.lastName}</T.TableCell>
                            <T.TableCell>{createdAt}</T.TableCell>
                            <T.TableCell><DueDate dueDate={dueDate} /></T.TableCell>
                        </T.TableRow>
                    </T.TableBody>
                </T.Table>
            </section>
            <section className='flex-1 h-full rounded-md'>
                <BriefContent brief={brief} />
            </section>
        </div>
    );
}
