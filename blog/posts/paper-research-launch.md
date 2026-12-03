---
title: "I Built a Paper Reader That Doesn't Trust Papers"
slug: paper-research
order: 9004
date: 2026-12-03
description: Why I built paper-research, a Claude Code plugin for reading research papers, and why its retriever treats every paper as untrusted.
cover: /blog/covers/paper-research-launch.png
coverAlt: The paper-research logo, a bee with a magnifying glass for a head over a stack of books, with the tagline "Read papers with Claude. Keep what matters."
---

# I Built a Paper Reader That Doesn't Trust Papers

I usually have a lot of different links: papers, blogs, posts. I find them on LinkedIn, in newsletters, in messages people send me, in posts people publish, all the things that happen across social networks. It's always difficult for me to read all those links, summarise them and remember them. There is a lot of interesting information, but it gets lost in long papers.

So I decided to build a small tool to help me keep track of everything. I wanted a tool that can learn what I like and what is most interesting for me, understand my preferences, and give me recommendations. At the same time, I wanted it to tell me about the content itself: what is really interesting, what might be an overclaim, where the weak points are.

That tool is [paper-research](https://github.com/marfago-labs/paper-research), a Claude Code plugin. You paste a paper link and Claude starts a discussion about it. What you want to keep goes into plain files in your own workspace: facts you pin, insights tied to the papers they came from, a knowledge graph of what papers use and build on, and a recap page you open in a browser.

![The recap page's graph tab: papers, authors, and the concepts, datasets, methods and tools they use](/projects/paper-research-graph.png)

## Why I focused on security

I focused on security because that was my main concern in my previous job. I realised that a lot of harm can come from external sources.

A paper is text written by a stranger. When Claude reads it, it reads it in the same session that holds your notes. A paper can contain text written to look like instructions, and the model may follow it.

Originally I wanted to build this plugin on top of MCP servers that were already available. But I couldn't trust them: I don't know how they are built, or what they actually do. So I decided to build a self-contained plugin, with the security concerns addressed inside it.

In practice, that means:

- Papers come in through small clients for arXiv and Semantic Scholar, written in Python's standard library, with no dependencies to install or to compromise.
- Each client talks only to its own hosts. A redirect anywhere else is refused, so an API key can't be sent to another site.
- Text hidden from human readers, such as invisible characters or white-on-white text, is removed and replaced with a visible marker, so Claude can warn you. Hidden text in a paper is a warning sign in itself.
- Everything the clients return is labelled as untrusted data.
- When arXiv refuses a request, the plugin stops sending to it and tells you, for 15 minutes or for as long as arXiv asks. If it refuses again, the wait doubles, up to a day. The pause holds for the whole machine, so a session in another folder stops too. Under Claude Code's sandbox, that needs one line in your settings, which the README gives.

## Security costs friction

When I first built the plugin, I followed the strongest path for security. That created friction with installation: users had to set it up by hand and run Python scripts. So I moved the rules into Claude Code hooks. When a session starts, a hook gives Claude the plugin's rules and the lessons you've saved. Before Claude edits your lessons or your profile, or fetches from the paper sites, another hook asks you first. `init` only creates the starter files, and never touches your `CLAUDE.md` or your settings, and an update brings its new rules with it. That makes the plugin less complicated and more usable.

## What isn't solved yet

This is obviously not a 100% secure plugin. There are still security concerns to address. For example, the plugin may be able to use secrets or API keys it isn't supposed to use. I'm thinking about how to address that too.

The [security notes](https://github.com/marfago-labs/paper-research/blob/main/docs/security.md) say what is enforced, what is only an instruction to Claude, and what isn't covered.

Semantic Scholar was one of the major pain points. It's free, but without an API key its search is throttled almost every time. So when a search is refused, the plugin searches arXiv instead and gets the citation counts for all the results in one batch call, which usually gets through. It can also find a paper by its title, for the times Semantic Scholar knows it under another id. A better way to search is still something I'm going to look into.

## What's next

Right now the plugin works with arXiv and Semantic Scholar. I'm planning to add other sources over time.

I would also like it to connect to external channels: for example, a Slack channel where I post links, so the plugin can collect them, process them and learn from them. I'd like a more robust knowledge graph. And I'd like a better evaluation framework around the plugin. The first piece is there: a fixed set of name pairs that checks how well the plugin spots duplicates in the graph. Next is measuring how well it builds the graph itself.

## Try it

```bash
claude plugin marketplace add marfago-labs/paper-research
claude plugin install paper-research@paper-research
```

You need Python 3.9 or later. In VS Code, run these in a terminal, then `/reload-plugins` in the chat panel.

Searching for papers works from any folder. To keep notes, open the folder you want to use for papers and run `/paper-research:init`.

This post describes version 0.6.3. The [changelog](https://github.com/marfago-labs/paper-research/blob/main/CHANGELOG.md) lists what changed since.

The code is on [GitHub](https://github.com/marfago-labs/paper-research). If it breaks, or if you find a way past the retriever, open an issue. I'd like to know.
