import BrandSelect from "@/components/BrandSelect";
import * as C from '@/components/ui/card'
import * as F from '@/components/ui/field'
import * as S from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { routes } from "@/lib/routes";
import Form from 'next/form'

export default function Login() {
    return (
        <>
            <C.Card className="w-full max-w-xl">
                <C.CardHeader>
                    <C.CardTitle className="font-oswald">
                        Guessy Bear
                    </C.CardTitle>
                </C.CardHeader>
                <C.CardContent>
                    <Form action='/'>
                        <LoginForm />
                    </Form>
                </C.CardContent>
                <C.CardFooter className="flex items-center justify-center not-first:">
                    <Button>
                        <Link href={routes.jobs()}>
                            Login
                        </Link>
                    </Button>
                </C.CardFooter>
            </C.Card>
        </>
    )
}

function LoginForm() {
    return (
        <F.FieldSet>
            <F.FieldGroup>
                <F.Field>
                    <F.FieldLabel htmlFor='username'>
                        Username
                    </F.FieldLabel>
                    <Input id='username' name='username' type='text' />
                </F.Field>
                <F.Field>
                    <F.FieldLabel htmlFor='password'>
                        Password
                    </F.FieldLabel>
                    <Input id='password' name='password' type='password' />
                </F.Field>
            </F.FieldGroup>
        </F.FieldSet>
    )
}
