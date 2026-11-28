// Doppio poster entry for make.fun (Node 22, standard library only).
//
// The entry is the X post itself. The poster was rendered from poster.html
// in a session that started after the competition opened, then posted on X
// from the public account @Surabos19 with the sponsor's caption word for
// word and a make.fun play code. This program hands in the post's address:
// it reads POST.json from the repository, checks that the address is an X
// status URL, and copies it unchanged to /output/POST.json, where the gate
// reads it. Nothing this program writes about the post is scored: the house
// reads the post's counts itself.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X status address: x.com or twitter.com, with or without www./mobile.,
// the handle and the status id digits (or /i/web/status/<id>), a query or
// fragment after it ignored.
const POST_URL = /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/(?:[^/]+\/)?(?:i\/web\/)?status\/(\d+)/;

const postPath = join(BOT_DIR, 'POST.json');
const raw = readFileSync(postPath, 'utf8');
const post = JSON.parse(raw) as { url?: unknown };
if (typeof post.url !== 'string' || !POST_URL.test(post.url)) {
  console.error(`POST.json does not name an X post: ${postPath}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POST.json'), raw);
