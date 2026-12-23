import { redirect } from '@sveltejs/kit';

const GUILD_WEBHOOK = 'https://n8n.raglobal.tn/webhook/guild';

// Accept both /guild and /guild/ without an extra redirect
export const trailingSlash = 'ignore';

// Guild invite links: forwards whatever code is given, the webhook does the checking
export function GET({ url, setHeaders }) {
	const target = new URL(GUILD_WEBHOOK);
	target.searchParams.set('code', url.searchParams.get('code') ?? '');

	setHeaders({ 'cache-control': 'no-store' });
	redirect(302, target);
}
