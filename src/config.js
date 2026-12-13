// Edit the birthday date and personal message here.
export const siteConfig = {
  herName: 'Shreya',
  birthdayDate: '2027-12-12T00:00:00+05:30',
  greeting: 'A little corner of the internet, made just for you.',
  note: `I hope you never forget how special you are to me. Thank you for all the little moments, the silly laughs, the comfort, and the memories that somehow become my favourites. I’m lucky to have you in my life. Keep being your lovely, wonderfully-you self.`,
  closing: `Your actual surprise is still waiting… so save that pretty smile for me. This is only the little beginning.`,
};

export const photos = Array.from({ length: 10 }, (_, index) => ({
  src: `/photos/photo-${String(index + 1).padStart(2, '0')}.jpg`,
  alt: `A memory ${index + 1} of Shreya`,
}));
