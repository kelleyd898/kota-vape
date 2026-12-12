import { describe, expect, it } from 'vitest';
import { contact } from '@/config/contact';
import { directWhatsAppUrl, whatsAppUrl } from '@/lib/whatsapp';

describe('owner-approved contact number', () => {
  it('uses 9540901517 for phone contact', () => {
    expect(contact.phone.replace(/\D/g, '')).toBe('919540901517');
  });

  it('sends WhatsApp enquiries to 9540901517 through the conversion page', () => {
    expect(contact.whatsapp.replace(/\D/g, '')).toBe('919540901517');
    expect(whatsAppUrl('Hello')).toBe('/whatsapp-redirect?text=Hello');
    expect(directWhatsAppUrl('Hello')).toBe('https://wa.me/919540901517?text=Hello');
  });
});