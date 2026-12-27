# There's a Repo for That

[![CI](../../actions/workflows/ci.yml/badge.svg)](../../actions/workflows/ci.yml)

**Say what you want to do. Get a free, open-source tool that does it.**

![Searching for "split bills with friends"](docs/images/search.png)

GitHub has a tool for almost everything, but you have to know what it is called. Here you type "find duplicate photos" or "see what is filling up my disk", in your own words.

- **Plain words in, a tool out.** With the steps to use it and what to watch out for, written by people.
- **Nothing there? Ask.** Requests are open for anyone to build, and finished tools go live on the site.
- **Made something? List it.** Fill in a short form, and people with that problem can find your project.
- **Private.** No account, no tracking. Your searches stay in your browser.

⭐ If you like the idea, a star helps other people find it.

## How it works

| Part | What it is |
| --- | --- |
| [`tools/`](tools) | Write-ups by people: one small file per tool |
| [`data/github.json`](data/github.json) | About 5,200 more tools, collected from GitHub and marked "not checked by us" |
| [`public/made/`](public/made) | Small tools made here because nobody else had. They run on your device and cannot use the internet |

The site is not online yet, but all of it runs on your computer. You need [Node](https://nodejs.org) 22.12 or newer.

```
git clone https://github.com/Viranshul-P/theres-a-repo-for-that
cd theres-a-repo-for-that
npm install
npm run dev
```

## How good is the search?

We test it with real questions that people asked on [Software Recommendations](https://softwarerecs.stackexchange.com) and that were answered with a GitHub project. For 32 of 64 questions, a recommended tool is among our first ten results. We gave 55 of the same questions to GitHub's own search, word for word, and it found none.

Half is a start, not the goal. The test only uses questions whose answer is in our list, and it counts other good tools as wrong.

Run `npm run score` to see it yourself, and which questions still go wrong.

## Help out

You do not need to be a programmer. Try a tool and write down how to use it, build a small one that somebody asked for, or make the search smarter.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md).
2. Pick a [good first issue](../../issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22+no%3Aassignee) and comment `/take`.

## Licence

[MIT](LICENSE). The questions in `data/questions.json` come from [Software Recommendations Stack Exchange](https://softwarerecs.stackexchange.com) under [CC BY-SA](https://stackoverflow.com/help/licensing), with a link to each one. Descriptions in `data/github.json` belong to their projects.
