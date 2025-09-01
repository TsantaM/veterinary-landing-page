'use client'

import Image from "next/image";
import Button from "../ui/button";
import { useHeaderHeigth } from "@/src/store";
import { sup } from "framer-motion/client";
import { Clock } from "lucide-react";
import Link from "next/link";
import { dogs, icons, posts, services, team } from "@/src/variables";

export default function LandingPage() {

    const { headerHeight } = useHeaderHeigth()

    return (
        <>
            <section className={`bg-[var(--yellow-primary)] flex flex-col lg:flex-row justify-center items-center gap-5 px-5 lg:px-32 py-10 lg:py-5`} style={{ minHeight: `calc(100dvh - ${headerHeight}px)` }}>
                <div className="flex flex-col items-center lg:items-start gap-5 text-white">
                    <h1 className="text-5xl font-semibold text-center lg:text-left lg:text-7xl">{`First I wanted to be a veterian`}</h1>
                    <p className="text-xl text-center lg:text-left font-extralight w-[85%]">
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. In deserunt ut voluptatem quis, tenetur facere doloremque sit!
                    </p>

                    <div className="flex items-center gap-3">
                        <Button variant="blue">Contact Us</Button>
                        <Button variant="outlined">Our Services</Button>
                    </div>
                </div>

                <div className="w-[75vw] md:w-[40vw] lg:w-[45vw] aspect-[4/5] relative">
                    <Image src='/image/pit-bull.png' alt='pit bull' fill />
                </div>

            </section>

            <section className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 px-5 lg:px-32 py-10 lg:py-5">
                <div className="flex flex-col items-center lg:items-start gap-3 lg:gap-7 text-[var(--text-secondary)]">
                    <h2 className="text-5xl font-semibold text-center lg:text-left">As a veterinarian and lover of animals.</h2>
                    <p className="text-xl lg:text-2xl w-[85%] text-center lg:text-left">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aperiam sint nam voluptatibus deserunt officia maxime.</p>
                    <Button variant="yellow">{`Our Services`}</Button>
                </div>

                <div className="w-[50vw] aspect-[1/1] relative">
                    <Image src='/image/two-veterinaries.png' alt='Two veterinaries and a dog' fill className="z-20" />
                    <div className="absolute z-20 w-full h-full top-0 left-0 bg-[var(--yellow-secondary)]/50"></div>
                    <div className="absolute z-0 w-1/2 h-1/2 bottom-[calc(0vh-4vw)] lg:bottom-[calc(0vh-2vw)] left-[calc(0vh-4vw)] lg:left-[calc(0vh-2vw)] bg-[var(--yellow-secondary)]"></div>
                </div>

            </section>


            <section className="bg-[var(--yellow-secondary)] min-h-screen flex flex-col items-center justify-center gap-10 px-5 lg:px-32 py-10 lg:py-5">
                <div className="text-white flex flex-col items-center gap-3">
                    <h2 className="text-center text-5xl font-bold">Our Services</h2>
                    <p className="text-2xl text-center w-[75%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit earum distinctio ratione?</p>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-3 items-center gap-5 lg:gap-20 text-white px-10">

                    {
                        services.map((s, index) => <div key={index} className="aspect-[3/4] flex flex-col gap-7">
                            <div className="relative w-full h-[66.66%] p-3 bg-white">
                                <Image src={s.image} alt={s.alt} fill className="border-5 border-white" />
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <h4 className="text-center text-2xl font-semibold">{s.title}</h4>
                                <p className="text-center text-xl">{s.description}</p>
                            </div>
                        </div>)
                    }


                </div>
            </section>


            <section className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 px-5 lg:px-32 py-10 lg:py-5">
                <div className="w-[50vw] aspect-[1/1] relative">
                    <Image src='/image/hear-cleanning.png' alt='Hear Cleanning' fill className="z-20" />
                    <div className="absolute z-20 w-full h-full top-0 left-0 bg-[var(--yellow-secondary)]/50"></div>
                    <div className="absolute z-0 w-1/2 h-1/2 bottom-[calc(0vh-4vw)] lg:bottom-[calc(0vh-2vw)] right-[calc(0vh-4vw)] lg:right-[calc(0vh-2vw)] bg-[var(--yellow-secondary)]"></div>
                </div>
                <div className="flex flex-col items-center lg:items-end gap-3 lg:gap-7 text-[var(--text-secondary)]">
                    <h2 className="text-5xl font-semibold text-center lg:text-right">As a veterinarian and lover of animals.</h2>
                    <p className="text-xl lg:text-2xl w-[85%] text-center lg:text-right">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aperiam sint nam voluptatibus deserunt officia maxime.</p>
                    <Button variant="yellow">{`Our Services`}</Button>
                </div>
            </section>


            <section className="bg-[var(--yellow-secondary)] min-h-screen flex flex-col items-center justify-center gap-10 px-5 lg:px-32 py-10 lg:py-5">
                <div className="text-white flex flex-col items-center gap-3">
                    <h2 className="text-center text-5xl font-bold">Our Services</h2>
                    <p className="text-2xl text-center w-[75%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit earum distinctio ratione?</p>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-3 items-center gap-5 lg:gap-20 text-white px-10">

                    {
                        dogs.map((s, index) => <div key={index} className="aspect-[3/4] flex flex-col gap-7">
                            <div className="relative w-full h-[66.66%] p-3 bg-white">
                                <Image src={s.image} alt={s.alt} fill className="border-5 border-white" />
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <p className="text-center text-2xl font-semibold"><span className="line-through">{s.price}</span> {s.actual_price}</p>
                                <Button variant="rounded">{`Buy Now`}</Button>
                            </div>
                        </div>)
                    }


                </div>
            </section>


            <section className="min-h-screen flex flex-col items-center justify-center gap-10 px-5 lg:px-32 py-10 lg:py-5">
                <div className="flex flex-col items-center gap-3 text-[var(--text-secondary)]">
                    <h2 className="text-center text-5xl font-bold">Our Services</h2>
                    <p className="text-2xl text-center w-[75%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit earum distinctio ratione?</p>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-3 items-center gap-5 lg:gap-20 text-[var(--text-secondary)] px-10">

                    {
                        team.map((s, index) => <div key={index} className="aspect-[3/4] flex flex-col gap-7">
                            <div className="relative w-full h-[66.66%] p-3 bg-white">
                                <Image src={s.image} alt={s.alt} fill className="border-5 border-white" />
                            </div>
                            <div className="flex flex-col items-center gap-5">
                                <div className="flex flex-col items-center gap-1">
                                    <h4 className="text-center text-2xl font-bold">{s.name}</h4>
                                    <p className="text-lg uppercase">{s.work}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Link href={s.facebook}><Clock /></Link>
                                    <Link href={s.instagram}><Clock /></Link>
                                    <Link href={s.tweeter}><Clock /></Link>
                                    <Link href={s.whatsapp}><Clock /></Link>
                                </div>
                            </div>
                        </div>)
                    }


                </div>
            </section>


            <section className="relative lg:h-[50dvh] flex flex-col lg:flex-row justify-evenly gap-10 items-center px-5 lg:px-32 py-10 lg:py-5">
                <Image src='/image/background.png' alt='a veterinary' fill />
                <div className="absolute w-full h-full top-0 left-0 bg-[var(--yellow-secondary)]/75"></div>

                {
                    icons.map((i, index) => <div key={index} className="z-20 flex flex-col items-center gap-5">
                        <div className="relative size-28">
                            <Image src={i.image} alt={i.alt} fill />
                        </div>
                        <div className="flex flex-col gap-2 items-center">
                            <p className="text-white text-center text-3xl">{i.number}</p>
                            <p className="text-white text-center text-4xl font-semibold">{i.title}</p>
                        </div>

                    </div>)
                }
            </section>

            <section className="min-h-screen flex flex-col items-center justify-center gap-10 px-5 lg:px-32 py-10 lg:py-5">
                <div className="flex flex-col items-center gap-3 text-[var(--text-secondary)]">
                    <h2 className="text-center text-5xl font-bold">Our Recent Posts</h2>
                    <p className="text-2xl text-center w-[75%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit earum distinctio ratione?</p>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-3 items-center gap-5 lg:gap-20 text-[var(--text-secondary)] px-10">

                    {
                        posts.map((s, index) => <div key={index} className="aspect-[3/4] flex flex-col gap-7">
                            <div className="relative w-full h-[66.66%] p-3 bg-white">
                                <Image src={s.image} alt={s.alt} fill className="border-5 border-white" />
                            </div>
                            <div className="flex flex-col items-start gap-5 p-3 shadow-xs shadow-slate-950 hover:shadow-xl">
                                <div className="flex flex-col gap-1">
                                    <h4 className="text-lg font-bold">{s.title}</h4>
                                    <small className="uppercase text-[var(--blue)]">{s.date}</small>
                                </div>
                                <p className="text-sm">{s.description}</p>
                                <Link href={s.link} className="text-[var(--blue)]">Read More +</Link>
                            </div>
                        </div>)
                    }


                </div>
            </section>

        </>
    )
}