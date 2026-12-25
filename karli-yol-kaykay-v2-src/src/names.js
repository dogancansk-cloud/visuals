// Names people may give themselves on the board: two to sixteen letters, and none that would hurt the next reader.
const LEAST = 2,
  MOST = 16,
  // unkind words, moved thirteen letters on so that nobody has to read them here
  open = (s) => s.replace(/[a-z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 97 + 13) % 26) + 97)).split(' '),
  thin = (s) => s.replace(/(.)\1+/gu, '$1'), // each letter once: fuuun is fun
  ANYWHERE = open(
    'bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy',
  ).map(thin),
  ALONE = open('fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv');
const flat = (s) =>
  s
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
    .replace(/[013457]/g, (c) => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't' })[c]);

// what is left when everything but letters, digits and a few signs is taken away
export const tidy = (s) =>
  [
    ...String(s)
      .normalize('NFC')
      .replace(/[^\p{L}\p{M}\p{N} ._-]/gu, '')
      .replace(/\s+/g, ' ')
      .trim(),
  ]
    .slice(0, MOST)
    .join('')
    .trim();
// '' it will do; otherwise the text that says what is wrong
export function wrong(name) {
  const s = tidy(name),
    q = flat(s);
  if ([...s].length < LEAST || !/[\p{L}\p{N}]/u.test(s)) return 'n_short';
  const solid = thin(q.replace(/[^\p{L}]/gu, ''));
  return ANYWHERE.some((w) => solid.includes(w)) || q.split(/[^\p{L}]+/u).some((w) => ALONE.includes(w)) ? 'n_bad' : '';
}
