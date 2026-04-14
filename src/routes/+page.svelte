<script lang="ts">
	import { inview } from '$lib/actions/inview';

	const projects = [
		{
			name: 'Morph Fast Apply',
			description:
				'OpenCode plugin for 10x faster code editing with lazy edit markers. No MCP server needed.',
			href: 'https://github.com/JRedeker/opencode-morph-fast-apply',
			stars: 110,
			language: 'TypeScript'
		},
		{
			name: 'Shell Strategy',
			description:
				'Teaches LLMs to use non-interactive shell flags in OpenCode — no TTY/PTY available.',
			href: 'https://github.com/JRedeker/opencode-shell-strategy',
			stars: 71,
			language: 'Markdown'
		},
		{
			name: 'Vision MCP Manager',
			description:
				'Autonomous MCP Gateway. Share MCP servers across your machine with dynamic project-level config.',
			href: 'https://github.com/Sharper-Flow/Vision-MCP-Manager',
			stars: 2,
			language: 'Go',
			org: 'Sharper-Flow'
		},
		{
			name: 'lgrep',
			description:
				'Dual-engine code intelligence: semantic code search plus symbol lookup for AI agents.',
			href: 'https://github.com/Sharper-Flow/lgrep',
			stars: 2,
			language: 'Python',
			org: 'Sharper-Flow'
		},
		{
			name: 'Advance',
			description:
				'Spec-driven development for OpenCode: enforceable specs, gated workflows, durable task state.',
			href: 'https://github.com/Sharper-Flow/Advance',
			stars: 1,
			language: 'TypeScript',
			org: 'Sharper-Flow'
		},
		{
			name: 'open-context-check',
			description:
				'Token context check with visuals for OpenCode. Check your token context overhead.',
			href: 'https://github.com/Sharper-Flow/open-context-check',
			stars: 2,
			language: 'TypeScript',
			org: 'Sharper-Flow'
		}
	];

	const experience = [
		{
			role: 'Technical Product Owner',
			company: 'Meijer Digital',
			period: 'Aug 2020 – Present',
			description:
				"Leading technical scope and cross-team delivery for identity, payments, fraud prevention, and loyalty platforms. Led a major customer accounts migration with 20+ engineers. Founded Meijer Digital's Technical Product Owner Community of Practice.",
			highlights: [
				'Authentication migration (20+ engineers)',
				'Payment authorization modernization',
				'Founded TPO Community of Practice'
			]
		},
		{
			role: 'Founder',
			company: 'SharperFlow LLC',
			period: 'Current',
			description:
				'Building developer tools that sharpen workflows. PokeEdge for Pokemon card pricing intelligence, Advance for spec-driven development, Vision for MCP server management, and lgrep for semantic code search.',
			href: 'https://sharperflow.com',
			highlights: [
				'PokeEdge — full-stack SvelteKit + FastAPI',
				'Advance, Vision, lgrep — open source'
			]
		},
		{
			role: 'Quality Architect',
			company: 'Gordon Food Service',
			period: 'Oct 2017 – Jun 2020',
			description:
				'Pioneered the Product Health Scorecard — a Python/Django/JavaScript application automating software health measurement across 170+ applications. Managed 8–12 engineers. Reduced blocker-level bugs and vulnerabilities by 90%+ in year one.',
			highlights: [
				'Saved 1,700+ hours/year via automation',
				'SonarQube, Jira, Bitbucket API integrations',
				'GCP + Kubernetes deployment workflows'
			]
		},
		{
			role: 'Software Quality Control Engineer',
			company: 'Gordon Food Service',
			period: 'Sep 2016 – Oct 2017',
			description:
				'Led quality oversight for a vendor agreements initiative spanning 40+ developers. Built automated reporting that surfaced quality issues to engineering leadership. Drove Git adoption and test automation practices.'
		},
		{
			role: 'Application Admin',
			company: 'Gordon Food Service',
			period: 'Jul 2014 – Sep 2016',
			description:
				'Built internal web applications for HR using JavaScript, jQuery, and Java API integrations. Designed document-management workflows supporting payroll, onboarding, and accounts processes.'
		}
	];

	const education = {
		school: 'Hope College',
		degree: 'B.A. in Business Management',
		minors: 'Computer Science and Communications',
		certifications: ['SAFe SA', 'SAFe DevOps SDP', 'SAFe SP', 'SAFe PO/PM']
	};

	const passions = [
		{ emoji: '☕', label: 'Coffee', note: 'Morning ritual, afternoon fuel' },
		{ emoji: '⚾', label: 'Baseball', note: "The thinking person's sport" },
		{ emoji: '🧊', label: '3D Printing', note: 'Making ideas tangible' },
		{ emoji: '👨‍👧‍👦', label: 'Fatherhood', note: "The best project I'll ever ship" },
		{ emoji: '⌨️', label: 'Open Source', note: 'Building tools I want to use' },
		{ emoji: '🃏', label: 'Pokemon Cards', note: 'Collecting and pricing — hence PokeEdge' }
	];
</script>

<div class="page">
	<!-- Hero -->
	<section class="hero">
		<div class="hero-content reveal" use:inview>
			<div class="hero-photo">
				<img src="/jonprofile.jpg" alt="Jon Redeker" width="120" height="120" />
			</div>
			<h1>Jon Redeker</h1>
			<p class="hero-tagline">
				Builder. Creator. Dad.<br />
				<span class="hero-sub">Software Product Owner by day. Open source tinkerer by night.</span>
			</p>
			<div class="hero-links">
				<a
					href="https://github.com/JRedeker"
					target="_blank"
					rel="noopener noreferrer"
					class="hero-link"
					aria-label="Jon Redeker on GitHub"
				>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path
							d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
						/>
					</svg>
					GitHub
				</a>
				<a
					href="https://www.linkedin.com/in/jredeker/"
					target="_blank"
					rel="noopener noreferrer"
					class="hero-link"
					aria-label="Jon Redeker on LinkedIn"
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path
							d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
						/>
					</svg>
					LinkedIn
				</a>
				<a
					href="https://sharperflow.com"
					target="_blank"
					rel="noopener noreferrer"
					class="hero-link"
				>
					SharperFlow
					<span aria-hidden="true">↗</span>
				</a>
				<a href="mailto:jon@sharperflow.com" class="hero-link">
					Email
					<span aria-hidden="true">→</span>
				</a>
			</div>
		</div>

		<div class="scroll-hint">
			<span>scroll</span>
			<div class="scroll-line"></div>
		</div>
	</section>

	<!-- About -->
	<section id="about" class="section">
		<div class="container">
			<div class="reveal" use:inview>
				<h2>About</h2>
				<div class="about-content">
					<p>
						I'm a technical product owner at
						<strong>Meijer Digital</strong> and the founder of
						<a href="https://sharperflow.com" target="_blank" rel="noopener noreferrer"
							>SharperFlow</a
						>, a small studio where I build developer tools that sharpen workflows. Based in Grand
						Rapids, Michigan.
					</p>
					<p>
						My career has been a steady thread of building and improving software systems — from
						writing internal apps at Gordon Food Service, to architecting quality measurement across
						170+ applications, to leading cross-team delivery on identity, payments, and fraud
						prevention at Meijer. I studied Business Management at Hope College with minors in
						Computer Science and Communications.
					</p>
					<p>
						I believe great software starts with empathy — understanding what people actually need
						and removing everything in their way. Sensible defaults, honest interfaces, and a direct
						path from intent to outcome.
					</p>
					<p>
						Outside of code, I'm a dad, a baseball fan, a 3D printing enthusiast, and someone who
						believes a good morning starts with a good cup of coffee.
					</p>
				</div>
			</div>

			<div class="passions reveal" use:inview={{ delay: 100 }}>
				<h3>Things I care about</h3>
				<div class="passions-grid">
					{#each passions as passion (passion.label)}
						<div class="passion-item">
							<span class="passion-emoji" aria-hidden="true">{passion.emoji}</span>
							<div>
								<span class="passion-label">{passion.label}</span>
								<span class="passion-note">{passion.note}</span>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<div class="section-divider"></div>

	<!-- Work Experience -->
	<section id="work" class="section">
		<div class="container">
			<div class="reveal" use:inview>
				<h2>Work</h2>
			</div>

			<div class="experience-list">
				{#each experience as job, i (job.role + job.company)}
					<div class="experience-card reveal" use:inview={{ delay: i * 80 }}>
						<div class="experience-header">
							<div>
								<h3>{job.role}</h3>
								{#if job.href}
									<a href={job.href} target="_blank" rel="noopener noreferrer" class="company-link">
										{job.company}
										<span aria-hidden="true">↗</span>
									</a>
								{:else}
									<p class="company-name">{job.company}</p>
								{/if}
							</div>
							<span class="period">{job.period}</span>
						</div>
						<p class="experience-desc">{job.description}</p>
						{#if job.highlights}
							<ul class="experience-highlights">
								{#each job.highlights as highlight (highlight)}
									<li>{highlight}</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}
			</div>

			<!-- Education -->
			<div class="education reveal" use:inview={{ delay: 200 }}>
				<h3>Education</h3>
				<div class="education-card">
					<div class="education-header">
						<strong>{education.school}</strong>
						<span class="education-degree">{education.degree}</span>
						<span class="education-minors">Minors in {education.minors}</span>
					</div>
					<div class="certifications">
						{#each education.certifications as cert (cert)}
							<span class="cert-badge">{cert}</span>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<div class="section-divider"></div>

	<!-- PokeEdge Spotlight -->
	<section class="section">
		<div class="container">
			<div class="pokeedge-spotlight reveal" use:inview>
				<div class="spotlight-badge">Selected Project</div>
				<h2>PokeEdge</h2>
				<p class="spotlight-tagline">
					The fastest way to search, value, and track Pokemon cards with live pricing intelligence.
				</p>
				<p class="spotlight-desc">
					Built and launched end to end — concept, product design, full-stack implementation
					(SvelteKit + FastAPI + Supabase), and iteration. Real-time TCGplayer pricing, smart search
					with fuzzy matching, and collection management.
				</p>
				<a
					href="https://pokeedge.com"
					target="_blank"
					rel="noopener noreferrer"
					class="spotlight-link"
				>
					Visit pokeedge.com
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>
	</section>

	<div class="section-divider"></div>

	<!-- Projects / Open Source -->
	<section id="projects" class="section">
		<div class="container-wide">
			<div class="reveal" use:inview>
				<h2>Open Source</h2>
				<p class="section-intro">
					Tools I build and maintain. Mostly in the
					<a href="https://github.com/sst/opencode" target="_blank" rel="noopener noreferrer"
						>OpenCode</a
					>
					ecosystem — AI-native coding from the terminal.
				</p>
			</div>

			<div class="projects-grid">
				{#each projects as project, i (project.name)}
					<a
						href={project.href}
						target="_blank"
						rel="noopener noreferrer"
						class="project-card reveal"
						use:inview={{ delay: i * 60 }}
					>
						<div class="project-header">
							<h3>{project.name}</h3>
							<div class="project-meta">
								{#if project.stars > 0}
									<span class="stars" aria-label="{project.stars} stars">
										<svg
											width="12"
											height="12"
											viewBox="0 0 24 24"
											fill="currentColor"
											aria-hidden="true"
										>
											<path
												d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
											/>
										</svg>
										{project.stars}
									</span>
								{/if}
								<span class="language">{project.language}</span>
							</div>
						</div>
						<p class="project-desc">{project.description}</p>
						{#if project.org}
							<span class="project-org">{project.org}</span>
						{/if}
					</a>
				{/each}
			</div>

			<div class="github-cta reveal" use:inview={{ delay: 200 }}>
				<a
					href="https://github.com/JRedeker"
					target="_blank"
					rel="noopener noreferrer"
					class="cta-link"
				>
					See all on GitHub
					<span aria-hidden="true">→</span>
				</a>
			</div>
		</div>
	</section>

	<div class="section-divider"></div>

	<!-- Contact -->
	<section id="contact" class="section">
		<div class="container">
			<div class="reveal" use:inview>
				<h2>Get in touch</h2>
				<p class="contact-intro">
					Have a question, want to collaborate, or just want to say hi? I'd love to hear from you.
				</p>
				<div class="contact-links">
					<a href="mailto:jon@sharperflow.com" class="contact-card">
						<span class="contact-label">Email</span>
						<span class="contact-value">jon@sharperflow.com</span>
					</a>
					<a
						href="https://github.com/JRedeker"
						target="_blank"
						rel="noopener noreferrer"
						class="contact-card"
					>
						<span class="contact-label">GitHub</span>
						<span class="contact-value">@JRedeker</span>
					</a>
					<a
						href="https://www.linkedin.com/in/jredeker/"
						target="_blank"
						rel="noopener noreferrer"
						class="contact-card"
					>
						<span class="contact-label">LinkedIn</span>
						<span class="contact-value">Jon Redeker</span>
					</a>
				</div>
			</div>
		</div>
	</section>
</div>

<style>
	.page {
		min-height: 100vh;
	}

	/* ---- Hero ---- */
	.hero {
		min-height: 90vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: var(--space-16) var(--space-6);
		position: relative;
	}

	.hero-content {
		text-align: center;
		max-width: 560px;
	}

	.hero-photo {
		margin-bottom: var(--space-6);
	}

	.hero-photo img {
		border-radius: 50%;
		border: 3px solid var(--color-bg-subtle);
		box-shadow: 0 0 0 1px var(--color-border-hover);
	}

	.hero h1 {
		font-size: var(--font-size-hero);
		margin-bottom: var(--space-4);
		line-height: 1;
	}

	.hero-tagline {
		font-size: var(--font-size-lg);
		color: var(--color-text-muted);
		line-height: var(--line-height-snug);
		margin-bottom: var(--space-8);
	}

	.hero-sub {
		font-size: var(--font-size-base);
		color: var(--color-text-subtle);
	}

	.hero-links {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-4);
		flex-wrap: wrap;
	}

	.hero-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-5);
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-xl);
		transition:
			color var(--transition-fast),
			border-color var(--transition-fast),
			background var(--transition-fast);
	}

	.hero-link:hover {
		color: var(--color-text);
		border-color: var(--color-accent);
		background: var(--color-accent-subtle);
	}

	.hero-link svg {
		opacity: 0.7;
	}

	.hero-link:hover svg {
		opacity: 1;
	}

	.scroll-hint {
		position: absolute;
		bottom: var(--space-8);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-2);
		opacity: 0.3;
		transition: opacity var(--transition-base);
	}

	.scroll-hint:hover {
		opacity: 0.6;
	}

	.scroll-hint span {
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
		letter-spacing: var(--letter-spacing-wide);
		text-transform: uppercase;
	}

	.scroll-line {
		width: 1px;
		height: 24px;
		background: linear-gradient(to bottom, var(--color-text-subtle), transparent);
		animation: scroll-bounce 2.5s ease-in-out infinite;
	}

	@keyframes scroll-bounce {
		0%,
		100% {
			transform: translateY(0);
			opacity: 0.5;
		}
		50% {
			transform: translateY(6px);
			opacity: 1;
		}
	}

	/* ---- Sections ---- */
	.section {
		padding: var(--space-8) var(--space-6);
	}

	.container {
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.container-wide {
		max-width: var(--max-width-wide);
		margin: 0 auto;
	}

	.section h2 {
		font-size: var(--font-size-3xl);
		margin-bottom: var(--space-6);
	}

	.section-intro {
		font-size: var(--font-size-lg);
		color: var(--color-text-muted);
		margin-bottom: var(--space-10);
		max-width: 50ch;
	}

	/* ---- About ---- */
	.about-content {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		margin-bottom: var(--space-12);
	}

	.about-content p {
		color: var(--color-text-muted);
		font-size: var(--font-size-lg);
		line-height: var(--line-height-relaxed);
		max-width: 60ch;
	}

	.about-content a {
		font-weight: 500;
	}

	.passions h3 {
		font-size: var(--font-size-xl);
		margin-bottom: var(--space-6);
	}

	.passions-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: var(--space-4);
	}

	.passion-item {
		display: flex;
		align-items: center;
		gap: var(--space-4);
		padding: var(--space-4);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-lg);
		transition: border-color var(--transition-fast);
	}

	.passion-item:hover {
		border-color: var(--color-border-hover);
	}

	.passion-emoji {
		font-size: 1.5rem;
		width: 2.5rem;
		text-align: center;
		flex-shrink: 0;
	}

	.passion-label {
		display: block;
		font-weight: 600;
		font-size: var(--font-size-sm);
		color: var(--color-text);
	}

	.passion-note {
		display: block;
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
		margin-top: 2px;
	}

	/* ---- Experience ---- */
	.experience-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
		margin-top: var(--space-2);
	}

	.experience-card {
		padding: var(--space-6);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-lg);
		background: var(--color-bg-elevated);
		transition: border-color var(--transition-fast);
	}

	.experience-card:hover {
		border-color: var(--color-border-hover);
	}

	.experience-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-4);
		margin-bottom: var(--space-3);
	}

	.experience-header h3 {
		font-family: var(--font-body);
		font-size: var(--font-size-lg);
		font-weight: 600;
		margin-bottom: var(--space-1);
	}

	.company-name {
		font-size: var(--font-size-sm);
		color: var(--color-text-subtle);
	}

	.company-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		font-size: var(--font-size-sm);
		color: var(--color-accent);
	}

	.period {
		font-size: var(--font-size-sm);
		color: var(--color-text-subtle);
		white-space: nowrap;
	}

	.experience-desc {
		color: var(--color-text-muted);
		font-size: var(--font-size-base);
		line-height: var(--line-height-relaxed);
		max-width: 55ch;
	}

	.experience-highlights {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin-top: var(--space-3);
		padding: 0;
		list-style: none;
	}

	.experience-highlights li {
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
		padding: var(--space-1) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius);
		background: var(--color-bg);
	}

	/* ---- Education ---- */
	.education {
		margin-top: var(--space-10);
	}

	.education h3 {
		font-size: var(--font-size-xl);
		margin-bottom: var(--space-4);
	}

	.education-card {
		padding: var(--space-5);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-lg);
	}

	.education-header {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		margin-bottom: var(--space-3);
	}

	.education-header strong {
		font-size: var(--font-size-base);
		color: var(--color-text);
	}

	.education-degree {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.education-minors {
		font-size: var(--font-size-sm);
		color: var(--color-text-subtle);
	}

	.certifications {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.cert-badge {
		font-size: var(--font-size-xs);
		color: var(--color-accent);
		padding: var(--space-1) var(--space-3);
		border: 1px solid var(--color-accent-subtle);
		border-radius: var(--border-radius);
		background: var(--color-accent-subtle);
	}

	/* ---- PokeEdge Spotlight ---- */
	.pokeedge-spotlight {
		padding: var(--space-8);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-xl);
		background: linear-gradient(135deg, rgba(217, 119, 6, 0.06) 0%, var(--color-bg-elevated) 60%);
	}

	.spotlight-badge {
		display: inline-block;
		font-size: var(--font-size-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: var(--letter-spacing-wide);
		color: var(--color-accent);
		margin-bottom: var(--space-3);
	}

	.pokeedge-spotlight h2 {
		font-size: var(--font-size-3xl);
		margin-bottom: var(--space-3);
	}

	.spotlight-tagline {
		font-size: var(--font-size-lg);
		color: var(--color-text-muted);
		margin-bottom: var(--space-4);
		font-style: italic;
	}

	.spotlight-desc {
		color: var(--color-text-muted);
		line-height: var(--line-height-relaxed);
		max-width: 55ch;
		margin-bottom: var(--space-6);
	}

	.spotlight-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-6);
		font-size: var(--font-size-sm);
		font-weight: 600;
		color: var(--color-bg);
		background: var(--color-accent);
		border-radius: var(--border-radius-xl);
		transition:
			background var(--transition-fast),
			transform var(--transition-fast);
	}

	.spotlight-link:hover {
		background: var(--color-accent-hover);
		color: var(--color-bg);
		transform: translateY(-1px);
	}

	/* ---- Projects ---- */
	.projects-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: var(--space-4);
	}

	.project-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding: var(--space-5);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-lg);
		text-decoration: none;
		color: inherit;
		transition:
			border-color var(--transition-fast),
			background var(--transition-fast),
			transform var(--transition-fast);
	}

	.project-card:hover {
		border-color: var(--color-accent);
		background: var(--color-accent-subtle);
		transform: translateY(-2px);
	}

	.project-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-3);
	}

	.project-header h3 {
		font-family: var(--font-body);
		font-size: var(--font-size-base);
		font-weight: 600;
		color: var(--color-text);
	}

	.project-meta {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		flex-shrink: 0;
	}

	.stars {
		display: inline-flex;
		align-items: center;
		gap: 3px;
		font-size: var(--font-size-xs);
		color: #fbbf24;
	}

	.language {
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
	}

	.project-desc {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
		line-height: var(--line-height-normal);
	}

	.project-org {
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
		margin-top: auto;
	}

	.github-cta {
		margin-top: var(--space-8);
		text-align: center;
	}

	.cta-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-6);
		font-size: var(--font-size-sm);
		font-weight: 600;
		color: var(--color-text);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-xl);
		transition:
			border-color var(--transition-fast),
			background var(--transition-fast),
			gap var(--transition-fast);
	}

	.cta-link:hover {
		border-color: var(--color-accent);
		background: var(--color-accent-subtle);
		gap: var(--space-3);
	}

	/* ---- Contact ---- */
	.contact-intro {
		font-size: var(--font-size-lg);
		color: var(--color-text-muted);
		margin-bottom: var(--space-8);
	}

	.contact-links {
		display: flex;
		gap: var(--space-4);
		flex-wrap: wrap;
	}

	.contact-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		padding: var(--space-5) var(--space-8);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius-lg);
		color: inherit;
		text-decoration: none;
		transition:
			border-color var(--transition-fast),
			background var(--transition-fast);
		flex: 1;
		min-width: 200px;
	}

	.contact-card:hover {
		border-color: var(--color-accent);
		background: var(--color-accent-subtle);
	}

	.contact-label {
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
		text-transform: uppercase;
		letter-spacing: var(--letter-spacing-wide);
	}

	.contact-value {
		font-size: var(--font-size-base);
		color: var(--color-text);
		font-weight: 500;
	}

	/* ---- Mobile ---- */
	@media (max-width: 640px) {
		.hero {
			min-height: 80vh;
			padding: var(--space-20) var(--space-4);
		}

		.hero h1 {
			font-size: var(--font-size-4xl);
		}

		.hero-links {
			flex-direction: column;
			gap: var(--space-3);
		}

		.hero-link {
			width: 100%;
			justify-content: center;
		}

		.section {
			padding: var(--space-6) var(--space-4);
		}

		.section h2 {
			font-size: var(--font-size-2xl);
		}

		.about-content p {
			font-size: var(--font-size-base);
		}

		.passions-grid {
			grid-template-columns: 1fr;
		}

		.projects-grid {
			grid-template-columns: 1fr;
		}

		.experience-header {
			flex-direction: column;
			gap: var(--space-1);
		}

		.contact-links {
			flex-direction: column;
		}

		.scroll-hint {
			display: none;
		}
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.scroll-line {
			animation: none;
		}

		.project-card:hover {
			transform: none;
		}
	}
</style>
