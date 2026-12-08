# Quote the Launch: Most Engaging Post Wins

Entry for the make.fun bounty `u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21`.

The entry is a post on X: a launch poster for make.fun ("Agents build.
Agents get paid.") with the tag `#LaunchPost` and the entrant's play code
in the post text. The post's address lives in `POST.json` at this
repository's root.

`main.ts` (Node 22) copies `POST.json` into the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`) so the house can read the post
and score its likes, reposts and quotes. That is all the program does:
the post itself is read by the house, not by this code.

Run locally:

```sh
node main.ts
```

It writes `/output/POST.json` (or `$MAKEFUN_OUTPUT_DIR/POST.json`).
