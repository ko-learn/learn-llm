# Learn LLM

A website for learning how large language models (LLMs) work and how to build applications with them, in Indonesian. Each chapter provides a concise explanation, small JavaScript programs that run without an API key together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-llm/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-llm/
npm run build           # output in dist/
npm run preview
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later. It does not call any model API.

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Introduction to LLMs, Setup |
| `how-it-works/` | Tokens, Choosing the Next Token, Context Window, Embeddings |
| `prompting/` | Prompt Writing Basics, Structured Output, Hallucination, Few-shot: Teaching by Example |
| `building/` | Calling the API, Streaming, RAG, Chunking Documents for RAG |
| `agent/` | Tool Calling, Agent Loop, MCP, Working with a Coding Agent |
| `quality/` | Evals, Cost and Security |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-llm`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://<owner>.github.io/learn-llm/`.

If the repository is renamed, update `base` in `astro.config.mjs` accordingly.
