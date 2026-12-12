import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

const title = "Deoriatal–Chandrashila in Winter: Snow, Difficulty & What to Check Before You Go";
const description = "Plan the winter trek from Sari to Deoriatal and from Chopta toward Tungnath and Chandrashila. Know what snow changes and what to verify before travelling.";
const url = 'https://www.hikingplanet.in/blog/deoriatal-chandrashila-winter-trek-guide';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: 'article', url, publishedTime: '2026-12-12', images: [{ url: '/images/deoriatal-lake-chaukhamba.webp', width: 1440, height: 782, alt: 'Deoriatal Lake at sunrise' }] },
};

export default function DeoriatalChandrashilaWinterGuide() {
    return (
        <main className="bg-[#F4F1EA] px-6 pb-20 pt-28 text-[#1F2F24] sm:pt-36">
            <article className="mx-auto max-w-3xl">
                <Link href="/latest-articles" className="font-semibold underline underline-offset-4">Back to Latest Articles</Link>
                <header className="mb-10 mt-8 border-b border-[#C7C9BA] pb-8">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest">Winter Trek Guide · Uttarakhand</p>
                    <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
                    <p className="mt-5 text-lg leading-8">{description}</p>
                    <p className="mt-5 text-sm">HikingPlanet Team · <time dateTime="2026-12-12">12 December 2026</time></p>
                </header>
                <figure className="mb-9">
                    <Image
                        src="/images/deoriatal-lake-chaukhamba.webp"
                        alt="Snow-covered Himalayan peaks reflected in Deoriatal Lake near Sari, Uttarakhand"
                        width={1440}
                        height={782}
                        sizes="(max-width: 816px) calc(100vw - 48px), 768px"
                        className="h-auto w-full rounded-2xl"
                    />
                    <figcaption className="mt-2 text-sm leading-6 text-[#1F2F24]/80">
                        Deoriatal Lake at sunrise. Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Deoriatal.jpg">Paritosh.raturi via Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized and converted to WebP; this is not a current trail report.
                    </figcaption>
                </figure>
                <div className="space-y-9 text-base leading-8 sm:text-lg">
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">Two walks, two different winter experiences</h2>
                        <p>The climb from Sari to Deoriatal is the lake walk. On a clear, calm morning you may see Chaukhamba reflected in the water. The higher walk starts from Chopta and climbs toward Tungnath and Chandrashila. Uttarakhand Tourism describes both in its regional itinerary, but don’t assume every operator combines them in the same way. Ask where you’ll stay, where transfers begin and which sections your group plans to walk.</p>
                    </section>
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">Will there be snow?</h2>
                        <p>Snow on the upper route is possible in winter, but it isn’t guaranteed. The road, the lake walk and the higher trail can all be in different condition on the same day. Regional snowfall news is not a trail report: ask for a recent update from your trek leader for each segment, including whether there’s hard ice on the descent.</p>
                    </section>
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">How difficult is it in winter?</h2>
                        <p>HikingPlanet lists its six-day itinerary as moderate. That’s a starting point, not a promise about conditions. The higher climb takes more effort than the lake walk, and wind or ice can make coming down slower than expected. A first-timer with good hill-walking fitness can discuss the route with a qualified local guide, but should be comfortable skipping the summit. Carry warm layers, insulated gloves, spare dry socks, waterproof boots with good grip and a headlamp. Ask your guide whether traction gear is needed and how to use it.</p>
                    </section>
                    <section>
                        <h2 className="mb-2 font-serif text-2xl font-bold">Four checks before you leave</h2>
                        <ol className="mt-3 list-decimal space-y-2 pl-6">
                            <li><strong>Road access:</strong> Is the road open to Sari and Chopta, and where will the vehicle actually drop you?</li>
                            <li><strong>Trail access:</strong> Which sections are open and considered safe right now? Check temple opening separately from trail access.</li>
                            <li><strong>Gear and arrangements:</strong> Ask about traction, stay, transfers, any required permissions and what’s included before paying.</li>
                            <li><strong>Plan B:</strong> If the summit is unsafe, check whether a shorter guided walk is possible. Only switch to the lake walk if its own road and trail are clear.</li>
                        </ol>
                    </section>
                    <aside className="rounded-2xl bg-white p-6 sm:p-8">
                        <h2 className="font-serif text-2xl font-bold">Planning your winter trek?</h2>
                        <p className="mt-2">Read the trek overview and ask the team about upcoming dates and current conditions before making travel plans.</p>
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                            <Link href="/treks/deoriatal-chandrashila-trek" className="font-semibold underline underline-offset-4">View the Deoriatal–Chandrashila trek</Link>
                            <Link href="/contact" className="font-semibold underline underline-offset-4">Ask HikingPlanet</Link>
                        </div>
                    </aside>
                    <p className="text-sm">Route reference: <a className="underline underline-offset-4" href="https://uttarakhandtourism.gov.in/treks-details/Deoriatal%20Chandrashila">Uttarakhand Tourism’s Deoriatal–Chandrashila guide</a>. It describes the route, not current road or trail access.</p>
                </div>
            </article>
        </main>
    );
}
