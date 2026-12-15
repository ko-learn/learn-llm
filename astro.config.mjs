// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-llm).
	base: '/learn-llm',
	integrations: [
		starlight({
			title: 'Learn LLM',
			description: 'Belajar cara kerja LLM dan cara membangun aplikasi di atasnya: token, prompting, API, RAG, tool calling, dan agent.',
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			editLink: { baseUrl: 'https://github.com/ko-learn/learn-llm/edit/main/' },
			customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
				head: [{ tag: 'meta', attrs: { name: 'theme-color', content: 'hsl(268 70% 48%)' } }, { tag: 'meta', attrs: { property: 'og:image', content: 'https://ko-learn.github.io/learn-llm/og.png' } }, { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ko-learn.github.io/learn-llm/og.png' } }, { tag: 'script', content: "(function(){try{var f=localStorage.getItem('reading-font');if(f==='inter'||f==='plex'||f==='serif')document.documentElement.dataset.font=f;}catch(e){}})();" }, { tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Cara Kerja', 'how-it-works'),
				section('Prompting', 'prompting'),
				section('Membangun Aplikasi', 'building'),
				section('Agent', 'agent'),
				section('Kualitas dan Biaya', 'quality'),
			],
		}),
	],
});
