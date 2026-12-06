/** Lower-case a title for use mid-sentence, keeping acronyms such as "3D" or "K-SMART". */
export function midSentence(title: string): string {
  const first = title.split(' ')[0] ?? '';
  if (/[A-Z0-9].*[A-Z]/.test(first) || /^\d/.test(first)) return title;
  return title.charAt(0).toLowerCase() + title.slice(1);
}
