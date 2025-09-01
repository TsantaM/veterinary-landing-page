import Link from "next/link"
import Input from "../ui/input"
import { Clock, Send } from "lucide-react"
import Button from "../ui/button"

export default function Footer() {

    const about = [
        {
            label: 'History',
            href: '/',
        },
        {
            label: 'Our Team',
            href: '/',
        },
        {
            label: 'Brand Guidelines',
            href: '/',
        },
        {
            label: 'Terms & Condition',
            href: '/',
        },
        {
            label: 'Privacy Policy',
            href: '/',
        },
    ]

        const services = [
        {
            label: 'How to Order',
            href: '/',
        },
        {
            label: 'Our Products',
            href: '/',
        },
        {
            label: 'Order Status',
            href: '/',
        },
        {
            label: 'Promo',
            href: '/',
        },
        {
            label: 'Payment Method',
            href: '/',
        },
    ]

    return (
        <footer className="flex flex-col lg:flex-row gap-10 justify-between min-h-[50dvh] bg-[var(--background-secondary)] text-white px-5 lg:px-32 py-10">
            <div className="flex items-start justify-between md:gap-10">
                <div className="flex flex-col items-start gap-5">
                    <h3 className="text-3xl font-semibold">About</h3>
                    <ul className="flex flex-col gap-2">

                        {
                            about.map((a, index) => <li key={index}><Link href={a.href} className="text-xl">{a.label}</Link></li>)
                        }

                    </ul>
                </div>
                <div className="flex flex-col items-start gap-5">
                    <h3 className="text-3xl font-semibold">Services</h3>
                    <ul className="flex flex-col gap-2">

                        {
                            services.map((a, index) => <li key={index}><Link href={a.href} className="text-xl">{a.label}</Link></li>)
                        }

                    </ul>
                </div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-5">
                <div className="flex flex-col">
                    <h3 className="text-2xl font-bold lg:text-end">Paw Patrol</h3>
                    <p className="text-xl lg:text-end">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
                <form action="" className="flex items-center lg:justify-end w-full">
                    <Input className="w-[50vw] lg:w-[25vw]"/>
                    <Button variant="form-submit"><Send/></Button>
                </form>
                <div className="flex items-center justify-end gap-5">
                    <Link href='/'><Clock/></Link>
                    <Link href='/'><Clock/></Link>
                    <Link href='/'><Clock/></Link>
                    <Link href='/'><Clock/></Link>
                </div>
            </div>
        </footer>
    )
}