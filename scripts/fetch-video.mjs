import {existsSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const url = process.env.PUBLIC_ASSETS_URL || 'https://muse.ai/files/1120262777840340/1901027001325012/cpkex50mrnpoxmstt5yolf73/miradas-public-v3.tgz';
if (existsSync('public/videos/miradas-demo.mp4')) process.exit(0);
const r = await fetch(url);
if (!r.ok) throw new Error(`video download failed: ${r.status}`);
writeFileSync('/tmp/miradas-public.tgz', Buffer.from(await r.arrayBuffer()));
execFileSync('tar', ['-xzf', '/tmp/miradas-public.tgz'], {stdio:'inherit'});
