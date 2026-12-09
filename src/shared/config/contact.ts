import type { TranslationKey } from '@/shared/i18n/messages';

/**
 * The single source for the three approved contact destinations. The Contact section, the Footer
 * Connect group, and the shared chrome registry all derive from this list, so the destinations
 * cannot drift. Email and LinkedIn are primary Contact actions; GitHub is complementary.
 *
 * No fourth destination, form, or third-party service is approved.
 */
export type ContactRank = 'primary' | 'complementary';

export type ContactDestinationConfig = {
  readonly id: string;
  readonly kind: 'email' | 'profile';
  readonly labelKey: TranslationKey;
  readonly href: string;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly rank: ContactRank;
};

export const contactDestinations: readonly ContactDestinationConfig[] = [
  {
    id: 'contact-email',
    kind: 'email',
    labelKey: 'contact.email',
    href: 'mailto:waldir04@gmail.com',
    external: false,
    newContext: false,
    rank: 'primary',
  },
  {
    id: 'contact-linkedin',
    kind: 'profile',
    labelKey: 'contact.linkedin',
    href: 'https://www.linkedin.com/in/waldirmartinez',
    external: true,
    newContext: true,
    rank: 'primary',
  },
  {
    id: 'contact-github',
    kind: 'profile',
    labelKey: 'contact.github',
    href: 'https://github.com/waldir04',
    external: true,
    newContext: true,
    rank: 'complementary',
  },
];
