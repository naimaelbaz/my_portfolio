import { Reveal } from "./Reveal";

const services = [
	{
		title: "UX/UI Design",
		body: "I create clean, user-friendly interfaces with a focus on usability and aesthetics. From wireframes to final design, I ensure smooth and engaging experiences.",
		image: "/src/assets/uxui.png",
	},
	{
		title: "Front-End Developer",
		body: "I develop responsive and accessible web interfaces, ensuring smooth performance and a great experience on every screen.",
		image: "/src/assets/front.png",
	},
	{
		title: "Back-End Developer",
		body: "I build efficient and scalable back-end systems, with reliable APIs, secure data handling, and thoughtful architecture.",
		image: "/src/assets/backend.png",
	},
];

export function Services() {
	return (
		<section
			id="services"
			className="relative overflow-hidden bg-gradient-to-b from-copper to-clay py-16 sm:py-24"
		>
			<div className="relative mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
				{/* Header */}
				<Reveal>
				<p className="flex items-center gap-1.5 pb-3.5 font-display text-[1.1rem] font-medium leading-none tracking-[0.1em] text-cream">
					<svg
						aria-hidden="true"
						viewBox="0 0 70 30"
						className="h-[1.1rem] w-12 shrink-0 fill-none stroke-forest-deep stroke-[4]"
					>
						<path d="M4 15h56" strokeLinecap="round" />
						<path
							d="M48 5l18 10-18 10"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
					<span>My Services</span>
				</p>
				<h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
					Services <span className="text-forest-deep">I Provide</span>
				</h2>
				</Reveal>

				{/* Cards */}
				<div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-7 lg:gap-10">
					{services.map(({ title, body, image }, i) => (
						<Reveal
							key={title}
							delay={i * 150}
							className="group relative flex justify-center pt-14"
						>
							{/* Icon holder, overlapping the top of the card */}
							<div className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 flex-col items-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]">
								<span className="h-1.5 w-28 rounded-full bg-clay-deep/80" />
								<div className="mt-2 grid h-28 w-32 place-items-center rounded-[1.75rem] bg-clay-deep shadow-[0_14px_30px_-12px_oklch(0_0_0/0.6)]">
									<img
										className="h-20 w-20 object-contain"
										src={image}
										alt=""
									/>
								</div>
							</div>

							{/* Card body */}
							<div className="min-h-[300px] w-full max-w-[430px] rounded-[2rem] bg-clay-deep px-8 pb-10 pt-28 shadow-[0_24px_60px_-24px_oklch(0_0_0/0.6)] sm:px-10">
								<h3 className="font-display text-xl text-cream sm:text-2xl">
									{title}
								</h3>
								<p className="mt-3 text-sm leading-relaxed text-cream/85 sm:text-base">
									{body}
								</p>
							</div>
						</Reveal>
					))}
				</div>

				{/* Footer sentence */}
				<Reveal delay={150}>
				<p className="mx-auto mt-16 max-w-3xl text-center text-lg leading-relaxed text-cream sm:text-2xl">
					Crafting seamless digital experiences with{" "}
					<span className="text-forest">clean design</span>,{" "}
					<span className="text-forest">smooth performance</span>, and{" "}
					<span className="text-forest">smart functionality</span>
				</p>
				</Reveal>
			</div>
		</section>
	);
}