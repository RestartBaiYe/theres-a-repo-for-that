# Security policy

Please **do not open a public issue** for a security problem. Use **Security → Report a vulnerability** on this repository. We aim to reply within 3 days.

We especially want to hear about:

- a listed tool that is harmful, was taken over, or is not what it says;
- a tool made here that sends data anywhere;
- a way for a tool's text to run code on the site.

## Rules we hold ourselves to

1. Tools made here run in a sandboxed frame. They cannot reach the page around them, and their Content-Security-Policy blocks the internet. A test checks that line.
2. The page around them only allows frames from this site, so a tool cannot open another website to send data to.
3. Text from GitHub is shown as text, never as HTML.
4. The site has no accounts, no tracking and no server of ours. Searches stay in the browser.

## Known limits

- Tools found on GitHub are **not checked by us**, and the site says so next to each one. We only leave out projects by topic, licence, age and stars.
- A write-up says how to use a tool. It is not a security review.
