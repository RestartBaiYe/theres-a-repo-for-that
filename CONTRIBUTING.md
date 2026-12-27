# Contributing

Thank you for helping! You need a GitHub account and nothing else. Many tasks need **no programming**.

## Pick by what you like

| You like | Start with |
| --- | --- |
| Trying out apps | [Write up a tool](#write-up-a-tool), no code needed |
| Making small web pages | [Make a tool someone asked for](#make-a-tool-here), plain HTML and JavaScript |
| Puzzles and words | Better search: issues labelled `area: search` |
| React and design | Issues labelled `area: site` |
| Scripts and GitHub Actions | Issues labelled `area: automation` |

## Your first pull request

1. **Pick an issue** that nobody is assigned to, and comment `/take`, alone on its line. You are assigned within a minute.
2. **Make the change.** The issue names the files and says how to know you are done.
3. **Open a pull request** that starts with `Closes #<issue number>`.

Stuck? Ask on the issue. No question is too small.

## Write up a tool

One tool is one small file in [`tools/`](tools). You can do it all in your browser with **Add a tool** on the site, or copy an existing file:

```json
{
  "name": "Spliit",
  "repo": "spliit-app/spliit",
  "site": "https://spliit.app",
  "about": "Keeps track of shared costs in a group and shows who owes what.",
  "solves": ["split bills with friends", "work out who owes whom"],
  "runsOn": ["web browser", "your own server"],
  "steps": ["Open spliit.app in your browser.", "Create a group and share its link.", "Add each cost and who it was for."],
  "watchOut": "Anyone with the group link can see and change it.",
  "triedBy": [{ "who": "your-github-name", "on": "Windows 11", "when": "2027-01" }]
}
```

- **Try the tool first**, and add yourself to `triedBy`. We ask for a screenshot of it working in the pull request.
- `solves` is what a person would type who has never heard of the tool. "Split bills with friends", not "expense management solution".
- `watchOut` is what you would tell a friend: what surprised you, what it cannot do. Leave it out if there is nothing.
- It must be free, open source and still looked after. No tools for piracy, cheating or spying on people.
- Listing your own project is welcome. Say so in the pull request, and describe it as honestly as you would someone else's.

## Make a tool here

When no good tool exists, we make one. Each is **one HTML file** in `public/made/<name>/index.html`, plus a write-up in `tools/<name>.json` without `repo`.

1. Copy [`public/made/collect-emails`](public/made/collect-emails/index.html) and keep its `Content-Security-Policy` line exactly as it is. It blocks the internet, so people can trust the tool with private files.
2. Build it with plain HTML, CSS and JavaScript in that one file. No libraries from other sites: they are blocked.
3. It must work with a keyboard and on a phone, and say what to do when something goes wrong.

## Run the site

You need [Node](https://nodejs.org) 22.12 or newer.

```
git clone https://github.com/<your-username>/theres-a-repo-for-that
cd theres-a-repo-for-that
npm install
npm run dev
```

Open the address it prints. Before a pull request, run `npm run check`. If you changed the search, run `npm run score` before and after, and put both results in the pull request.

[AGENTS.md](AGENTS.md) is a one-page map of the code.

## Difficulty

| Label | What to expect | Time |
| --- | --- | --- |
| `easy` | One or two files. The issue tells you exactly what to do | 1 to 3 hours |
| `medium` | A few files, with tests | Half a day to a day |
| `hard` | You help decide how it works. **Comment your plan first and wait for an OK** | Several days |

## Fair play

- Hold **2 issues** at most, and take one only when you are ready to start.
- Cannot finish? Comment `/release`. That is completely fine.
- After **7 days** without news we may ask you, and then give the issue to someone else.
- Want something that is not in the list? Open an issue first, so your work is not wasted.

## Using AI tools

AI tools are welcome for code. But the pull request is **yours**: read every line, run the checks, and be ready to explain it. Never let AI write that you tried a tool when you did not. We close pull requests with invented steps.

Be kind: we follow a [Code of Conduct](CODE_OF_CONDUCT.md).
