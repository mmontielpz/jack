// Single source of truth for JACK versions derived directly from repository source files.
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.cwd(), '..');
const binJack = readFileSync(join(root, 'bin/jack'), 'utf8');
const desktopPkg = JSON.parse(readFileSync(join(root, 'desktop/package.json'), 'utf8'));
const citation = readFileSync(join(root, 'CITATION.cff'), 'utf8');

const cliVer = binJack.match(/^readonly JACK_VERSION='([^']+)'/m)?.[1] ?? '0.1.1';
const desktopVer = desktopPkg.version ?? '0.1.0';
const milestoneVer = citation.match(/^version:\s*"([^"]+)"/m)?.[1] ?? '0.2.0-rc.1';

export const cliVersion = () => cliVer;
export const desktopVersion = () => desktopVer;
export const milestone = () => milestoneVer;
