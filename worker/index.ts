/* The site's only server code: emails the contact form (POST /api/contact).
   Everything else is the static export in out/. Set-up steps are in README.md, "Contact form". */

import { invalidFields, SERVICES, type Field } from '../src/lib/enquiry';

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL: {
    send(message: {
      to: string;
      from: { email: string; name: string };
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<unknown>;
  };
  LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  /** comma-separated; the first one must get the email, the rest are copies */
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

async function contact(request: Request, env: Env) {
  if (request.method !== 'POST') return reply(405, 'method');
  // only our own pages may post here
  if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403, 'origin');

  const { success } = await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' });
  if (!success) return reply(429, 'busy');

  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, 'too-long');
  let body: Record<string, unknown> | null;
  try {
    body = JSON.parse(raw);
  } catch {
    body = null;
  }
  if (!body || typeof body !== 'object') return reply(400, 'invalid');

  // a hidden box people never see: only bots fill it in. Say "sent" so they don't try again.
  if (body.leave_empty) return reply(200);
  // nobody fills in the form in under 2 seconds. A real error, so a person can just press again.
  if (!(Number(body.elapsed) >= 2000)) return reply(400, 'too-fast');
  if (invalidFields(body).length) return reply(400, 'invalid');

  const v = (f: Field) => String(body[f] ?? '').trim();
  const line = (f: Field) => v(f).replace(/\s+/g, ' ');
  const service = SERVICES.find((s) => s.value === v('service'))!.label;
  const labels: [string, string][] = [
    ['Name', line('name')],
    ['Email', line('email')],
    ['Business', line('business')],
    ['Phone', line('phone')],
    ['Service', service],
    ['Website', line('website')],
  ];
  const text = [
    ...labels.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    '',
    v('message') || '(no message)',
  ].join('\n');

  // one email each, so a problem with an extra address doesn't stop CPG's.
  // Only the first address (CPG) counts as sent: a copy to a tester is not a delivered enquiry.
  const results = await Promise.allSettled(
    env.CONTACT_TO.split(',').map((to) =>
      env.EMAIL.send({
        to: to.trim(),
        from: { email: env.CONTACT_FROM, name: 'CPG website' },
        replyTo: line('email'),
        subject: `Website enquiry: ${service} (${line('name')})`,
        text,
      }),
    ),
  );
  results.forEach((r) => r.status === 'rejected' && console.error('Contact email failed:', r.reason));
  return results[0].status === 'fulfilled' ? reply(200) : reply(502, 'not-sent');
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    return new URL(request.url).pathname === '/api/contact' ? contact(request, env) : env.ASSETS.fetch(request);
  },
};

export default worker;
