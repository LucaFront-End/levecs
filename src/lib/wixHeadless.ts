/**
 * Capa de preparación para Etapa 2: Wix Headless (@wix/sdk, Wix Inbox, Wix CRM / Forms).
 * Centraliza los payloads de leads del Chat en Vivo, Pop-up de Brochure y Modal de Diagnóstico
 * para conectar las credenciales de Wix Headless en un único punto sin tocar la UI.
 */

export interface WixInboxLeadPayload {
  source: 'live-chat' | 'brochure-popup' | 'diagnostic-modal';
  name: string;
  email: string;
  company?: string;
  topic?: string;
  initialMessage?: string;
  createdAt: string;
  pagePath: string;
}

export interface WixInboxChatMessage {
  id: string;
  sender: 'visitor' | 'agent';
  text: string;
  timestamp: string;
}

export async function registerWixLead(
  payload: Omit<WixInboxLeadPayload, 'createdAt' | 'pagePath'>
): Promise<{ ok: true; sessionId: string }> {
  const fullPayload: WixInboxLeadPayload = {
    ...payload,
    createdAt: new Date().toISOString(),
    pagePath: typeof window !== 'undefined' ? window.location.pathname : '/',
  };

  if (typeof window !== 'undefined') {
    try {
      const prev = JSON.parse(
        window.sessionStorage.getItem('levecs_wix_leads') ?? '[]'
      );
      prev.push(fullPayload);
      window.sessionStorage.setItem('levecs_wix_leads', JSON.stringify(prev));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  return {
    ok: true,
    sessionId: `wix_${Math.random().toString(36).slice(2, 10)}`,
  };
}
