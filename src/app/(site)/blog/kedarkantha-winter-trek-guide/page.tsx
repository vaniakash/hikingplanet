import type { Metadata } from 'next';
import Link from 'next/link';

const title = 'Kedarkantha Winter Trek: A First-Timer’s Guide';
const description = 'Planning Kedarkantha this winter? Learn what to expect from Sankri, how to prepare and pack, and what to check before your first snow trek.';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: 'https://www.hikingplanet.in/blog/kedarkantha-winter-trek-guide' },
    openGraph: { title, description, type: 'article', url: 'https://www.hikingplanet.in/blog/kedarkantha-winter-trek-guide' },
};

export default function KedarkanthaWinterTrekGuide() {
    return (
        <main className="bg-[#F4F1EA] px-6 pb-20 pt-28 text-[#1F2F24] sm:pt-36">
            <article className="mx-auto max-w-3xl">
                <Link href="/blog" className="font-semibold underline underline-offset-4">Back to all articles</Link>
                <header className="mb-10 mt-8 border-b border-[#C7C9BA] pb-8">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest">Winter Trek Guide · Uttarakhand</p>
                    <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
                    <p className="mt-5 text-lg leading-8">{description}</p>
                    <p className="mt-5 text-sm">HikingPlanet Team · <time dateTime="2026-12-10">10 December 2026</time></p>
                </header>

                <div className="space-y-9 text-base leading-8 sm:text-lg">
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">Why Kedarkantha in winter?</h2>
                        <p>Kedarkantha starts near Sankri in Uttarkashi and takes you from forest paths to a high, exposed summit. For a first Himalayan winter trek, the big attraction is trying a real summit day on a multi-day outing. Snow is possible from December through February, but how much you see depends on recent weather and where you are on the route. An advertised departure is not a snow or summit guarantee.</p>
                    </section>
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">What does the trek feel like?</h2>
                        <p>Expect a gradual start in the forest and a harder final climb. Summit morning may start before daylight; wind, ice and cold can make even a short stretch slow. The descent can be slippery too, so keep energy in reserve. HikingPlanet lists Kedarkantha as a six-day, moderate trek. A fit first-timer can consider it, but moderate does not mean easy in winter. Camp stops and the summit plan can change with conditions.</p>
                    </section>
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">Get ready before you go</h2>
                        <p>Build up to longer walks on hills or stairs in your trekking shoes. Practise carrying a light daypack and get comfortable walking downhill. Start with a pace you can sustain instead of trying to keep up with the fastest person on the trail.</p>
                        <ul className="mt-3 list-disc space-y-1 pl-6">
                            <li>Pack a warm base layer, fleece, insulated jacket and a windproof outer layer.</li>
                            <li>Bring grippy trekking boots, dry spare socks, insulated gloves and a warm hat.</li>
                            <li>Carry a headlamp with spare batteries, sunglasses and sunscreen.</li>
                            <li>Ask your trek leader if traction gear is needed and what the operator provides; do not assume it is included.</li>
                        </ul>
                    </section>
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">Check these before you leave</h2>
                        <p>Ask your operator for the latest trail and road conditions, whether permits and equipment are included, and how the itinerary changes if conditions deteriorate. On the trek, tell your leader promptly if you feel unwell. If the leader calls a turnaround, treat it as part of the plan, not a failed trip.</p>
                    </section>
                    <aside className="rounded-2xl bg-white p-6 sm:p-8">
                        <h2 className="font-serif text-2xl font-bold">Planning a Kedarkantha trip?</h2>
                        <p className="mt-2">See HikingPlanet’s itinerary or ask the team about current trail conditions and batch availability.</p>
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                            <Link href="/treks/kedarkantha-trek" className="font-semibold underline underline-offset-4">View the Kedarkantha trek</Link>
                            <Link href="/contact" className="font-semibold underline underline-offset-4">Ask HikingPlanet</Link>
                        </div>
                    </aside>
                    <p className="text-sm">Further reading: <a className="underline underline-offset-4" href="https://uttarakhandtourism.gov.in/sites/default/files/trek-doc/2022-02/Itinerary_KEDARKANTHA%20Trek_1.pdf">Uttarakhand Tourism’s Kedarkantha itinerary</a> and <a className="underline underline-offset-4" href="https://trekthehimalayas.com/trek-update-10-dec-2026">the 10 December 2026 regional trail update</a>. Check with your own trek leader for current conditions.</p>
                </div>
            </article>
        </main>
    );
}
