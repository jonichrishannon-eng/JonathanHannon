export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href?: string;
  note?: string;
  copyable?: boolean;
}

/**
 * Centralized contact details used by both the "Request a Demo" modal
 * and the Contact footer.
 *
 * Edit your real contact details below where marked `// contact info here`.
 */
export const contactConfig = {
  githubHandle: '@jonichrishannon-eng',
  githubUrl: 'https://github.com/jonichrishannon-eng',
  availabilityLabel: 'IT Apprenticeship · Open to Select Collaborations & Demos',
  demoHeadline: 'Request a Live Demo',
  demoSubtitle:
    'Interested in a live walkthrough, architecture breakdown, or early preview? Reach out directly using the channels below.',
  channels: [
    // contact info here
    {
      id: 'email',
      label: 'Direct Email',
      value: 'contact info here', // contact info here — e.g. 'jonathan@yourdomain.dev'
      href: '', // contact info here — e.g. 'mailto:jonathan@yourdomain.dev'
      note: 'Best for project inquiries & live demos',
      copyable: true,
    },
    // contact info here — add Phone, Discord, LinkedIn, or X below if desired
    {
      id: 'direct-channel',
      label: 'Direct Handle / Phone',
      value: 'contact info here', // contact info here — e.g. Discord handle or phone
      href: '', // contact info here
      note: 'Fastest response for technical walkthroughs',
      copyable: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/jonichrishannon-eng',
      href: 'https://github.com/jonichrishannon-eng',
      note: 'Public repositories & open experiments',
      copyable: false,
    },
  ] satisfies ContactChannel[],
};
