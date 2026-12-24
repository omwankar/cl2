type GraphConfig = {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  sender: string;
};

type CachedToken = { value: string; expiresAt: number };

let cachedToken: CachedToken | null = null;

export function getGraphConfig(defaultSender: string): GraphConfig | null {
  const tenantId = process.env.MS_GRAPH_TENANT_ID?.trim();
  const clientId = process.env.MS_GRAPH_CLIENT_ID?.trim();
  const clientSecret = process.env.MS_GRAPH_CLIENT_SECRET?.trim();
  if (!tenantId || !clientId || !clientSecret) return null;
  return {
    tenantId,
    clientId,
    clientSecret,
    sender: process.env.MS_GRAPH_SENDER?.trim() || defaultSender,
  };
}

async function getAccessToken(config: GraphConfig): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.value;
  }

  const res = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(config.tenantId)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        scope: 'https://graph.microsoft.com/.default',
        grant_type: 'client_credentials',
      }),
      cache: 'no-store',
    }
  );

  const data = (await res.json().catch(() => null)) as
    | { access_token?: string; expires_in?: number; error?: string; error_description?: string }
    | null;

  if (!res.ok || !data?.access_token) {
    throw new Error(
      `Graph token request failed (${res.status}): ${data?.error ?? ''} ${data?.error_description ?? ''}`.trim()
    );
  }

  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
  return cachedToken.value;
}

export async function sendGraphMail(
  config: GraphConfig,
  mail: {
    to: string;
    replyTo?: { name: string; address: string };
    subject: string;
    html: string;
  }
): Promise<void> {
  const token = await getAccessToken(config);

  const res = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(config.sender)}/sendMail`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: {
          subject: mail.subject,
          body: { contentType: 'HTML', content: mail.html },
          toRecipients: [{ emailAddress: { address: mail.to } }],
          ...(mail.replyTo
            ? { replyTo: [{ emailAddress: mail.replyTo }] }
            : {}),
        },
        saveToSentItems: true,
      }),
      cache: 'no-store',
    }
  );

  if (res.status !== 202) {
    const detail = await res.text().catch(() => '');
    if (res.status === 401) cachedToken = null;
    throw new Error(`Graph sendMail failed (${res.status}): ${detail.slice(0, 500)}`);
  }
}
