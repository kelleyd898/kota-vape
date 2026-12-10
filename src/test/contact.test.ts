import { describe, expect, it } from 'vitest';
import { contact } from '@/config/contact';
import { directWhatsAppUrl, whatsAppUrl } from '@/lib/whatsapp';

describe('owner-approved contact number', () => {
  it('uses 8397843812 for phone contact', () => {
    expect(contact.phone.replace(/\D/g, '')).toBe('918397843812');
  });

  it('sends WhatsApp enquiries to 8397843812 through the conversion page', () => {
    expect(contact.whatsapp.replace(/\D/g, '')).toBe('918397843812');
    expect(whatsAppUrl('Hello')).toBe('/whatsapp-redirect?text=Hello');
    expect(directWhatsAppUrl('Hello')).toBe('https://wa.me/918397843812?text=Hello');
  });
});