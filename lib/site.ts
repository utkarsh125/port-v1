export const site = {
  name: 'Utkarsh Pandey', url: 'https://www.utkarshpandey.in',
  description: 'Full-stack developer building thoughtful web experiences. Notes on software, AI systems, and security.',
  email: 'hello@utkarshpandey.in',
  resume: 'https://drive.google.com/file/d/1Bi0AGXBAPg5edaXlEbpJNUYmHsmrjZNU/view',
  booking: 'https://cal.com/utkarsh125',
  github: 'https://github.com/utkarsh125', linkedin: 'https://www.linkedin.com/in/utkarsh125', twitter: 'https://x.com/linkedutkarsh',
};
export function formatDate(value: string, short = false) {
  return new Intl.DateTimeFormat('en', { day:'numeric', month:short?'short':'long', ...(short?{}:{year:'numeric'}), timeZone:'UTC' }).format(new Date(value));
}
