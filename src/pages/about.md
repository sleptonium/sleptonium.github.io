---
title: About
description: What this site is and how it is put together.
hide_table_of_contents: true
---

# About

This is a public slice of a private notebook, published under the name
Sleptonium.

Most of what I keep stays on my own machine — working notes, network diagrams,
half-formed ideas, plenty with details I have no intention of publishing. A
small, deliberate subset gets published here: the references I actually return
to, written up properly rather than dumped.

If a page is here, I thought it was worth someone else's time. That's a higher
bar than "I found this interesting once", so this site will always be much
smaller than my notes.

## How it's built

Notes live in a private vault as plain Markdown. A publishing script copies
across only the notes explicitly marked `publish: true`, and refuses to run at
all if it finds anything that looks private — internal addresses, hostnames,
keys, or a public page linking to a private one. Everything else never leaves
the machine.

The site itself is [Docusaurus](https://docusaurus.io/), deployed to GitHub
Pages. Source is on [GitHub](https://github.com/sleptonium/sleptonium.github.io).

<!-- Optional: a line or two on what you work on and what you're interested in,
     if you ever want one. Nothing identifying required. -->
