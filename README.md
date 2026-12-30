# Retro Pink Style Linktree-like Website

## Introduction

I originally started this project as my friend says she has forgotten her Linktree credentials, thus the access to her account. Therefore, I wanted to build her an alternative to Linktree, which she would have full control over the site as well.


## Demonstration

Here's the ~information about the Mercedes CLR GTR~ demonstration GIF of the website! It has an on-load animation, as well as some hover effects (but I decided to show only the load animation cause I want to leave the hover part for you to discover yourself!).

![Demo GIF](../assets/demo.gif?raw=true)

## Tech Stacks

- Bun: JavaScript Runtime (Dev environment)
- Vite: Build Tool
- SvelteKit (Static): Frontend UI Library
- TailwindCSS: Styling
- Tabler Icons: Icons

##  Getting Started

In order to use this project as a replacement of Linktree, there are quite a few steps.

1. Install dependencies

```bash
bun install
```

2. Edit `config.json` and put your own profile picture.

```bash
cp config.json.example config.json
vim config.json

# Optional: Use a static image file instead.
cp your_image.png static/assets/pfp.png
```

3. Build the site

```bash
bun run build
```

4. Host it

The generated static site is at `build/`. You can host them using any static site hosting service.

## AI Disclosure

No AI is used in this project, all the researches and code are done on my own.
