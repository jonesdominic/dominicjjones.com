export const SPEAKING_INVITE_ENDPOINT = '/api/speaking-invite'

export type SpeakingFormKind = 'invite' | 'event-details'

export function composeContactName(firstName: string, lastName: string, fallback = ''): string {
  const composed = `${firstName} ${lastName}`.trim()
  return composed || fallback.trim()
}

export async function submitSpeakingInvite(
  payload: Record<string, string>,
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const response = await fetch(SPEAKING_INVITE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) {
      return {
        ok: false,
        message:
          'Sorry, that didn’t go through. Please write to dominic@dominicjjones.com and it will reach me.',
      }
    }
    return { ok: true }
  } catch {
    return {
      ok: false,
      message: 'Something went wrong. Please email me at dominic@dominicjjones.com.',
    }
  }
}
