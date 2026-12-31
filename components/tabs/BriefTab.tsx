import * as T from '@/components/ui/table'
import BriefContent from '../briefs/blocknote/BriefContent';
import DueDate from '../duedate/DueDate';
import ProfileToolTip from '../ProfileToolTip';
import { type Block } from '@blocknote/core';
import { FormatDateTime } from '@/lib/dates';
import { type JobListItem } from '@/lib/queries/jobs';

export default function BriefTab({ ...props }: Omit<JobListItem, 'updatedAt' | 'customerId' | 'createdById'>) {

    return (
        <div className='flex flex-col gap-4'>
            <section className='flex flex-row items-center justify-between'>
                <h2 className='pb-1'>Job Details:</h2>
                <div className='flex flex-wrap gap-4'>
                    {props.resources?.map(res => (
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
                            <T.TableCell className="font-bold">{props.title}</T.TableCell>
                            <T.TableCell>{props.customer.name}</T.TableCell>
                            <T.TableCell>{props.createdBy.firstName} {props.createdBy.lastName}</T.TableCell>
                            <T.TableCell>{FormatDateTime(props.createdAt)}</T.TableCell>
                            <T.TableCell><DueDate dueDate={props.dueDate} /></T.TableCell>
                        </T.TableRow>
                    </T.TableBody>
                </T.Table>
            </section>
            <section className='flex-1 h-full rounded-md'>
                {props.brief ?
                    (<BriefContent brief={props.brief as string | Block[]} />)
                    :
                    (<p>No brief yet.</p>)
                }
            </section>
        </div>
    );
}
