# Boost make.fun's newest posts on X — entry

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261221-2000).

`POSTS.json` lists four public X posts from @Melo_wzj, each quoting a
different @makefunai post and carrying its play code. `main.ts` (Node 22+,
standard library only) copies `POSTS.json` into the output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
