# script words -> spans (asr.json) by monotone DP on fuzzy similarity; words spread by syllables inside each span
import json, re, sys, difflib, unicodedata
sc, asr, out = sys.argv[1:4]
def norm(s): s = unicodedata.normalize('NFD', s.lower()); return re.sub(r'[^a-z0-9 ]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))
N = {'47':'quarenta e sete','48':'quarenta e oito','49':'quarenta e nove','50':'cinquenta','51':'cinquenta e um','90':'noventa','5':'cinco','18':'dezoito','1':'um','2':'dois'}
def dedupe(t):
    p = [x.strip() for x in re.split(r'(?<=[.!?])\s+', t) if x.strip()]; o = []
    for x in p:
        if not o or norm(x) != norm(o[-1]): o.append(x)
    t = ' '.join(o); return ' '.join(N.get(w, w) for w in t.split())
W = open(sc).read().split(); S = json.load(open(asr)); S = [s for s in S if s['e'] - s['s'] > 0.05]
T = [norm(dedupe(s['text'])) for s in S]; Wn = [norm(w) for w in W]
n, m = len(S), len(W); INF = -1e9
best = [[INF] * (m + 1) for _ in range(n + 1)]; bk = [[0] * (m + 1) for _ in range(n + 1)]; best[0][0] = 0
for i in range(1, n + 1):
    for j in range(0, m + 1):
        for k in range(max(0, j - 25), j + 1):   # span i gets words k..j-1 (may be empty)
            if best[i - 1][k] == INF: continue
            chunk = ' '.join(Wn[k:j]); r = difflib.SequenceMatcher(None, chunk, T[i - 1]).ratio() if chunk or T[i-1] else 1
            v = best[i - 1][k] + r * (len(chunk) + len(T[i - 1])) / 2 - (3 if not chunk else 0)
            if v > best[i][j]: best[i][j] = v; bk[i][j] = k
j = m; seg = []
for i in range(n, 0, -1): k = bk[i][j]; seg.append((i - 1, k, j)); j = k
seg.reverse()
def syl(w): return max(1, len(re.findall(r'[aeiouáéíóúâêôãõà]+', w.lower())))
res = []
for i, k, j in seg:
    if j <= k: continue
    s, e = S[i]['s'], S[i]['e']; tot = sum(syl(w) for w in W[k:j]); t = s
    for w in W[k:j]:
        d = (e - s) * syl(w) / tot; res.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3)}); t += d
assert len(res) == m, (len(res), m)
json.dump(res, open(out, 'w'), ensure_ascii=False, indent=0)
for i, k, j in seg: print(round(S[i]['s'], 2), ' '.join(W[k:j]), '|', T[i][:40])
