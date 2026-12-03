# Sincroniza cenas e legendas com a narração.
# Entrada: audio/narracao_original.wav + audio/whisper_words.json (tempos por palavra)
# Saída: src/timing.json (duração de cada cena, tempo de cada palavra, trechos com voz)
#        audio/narracao.wav (áudio já posicionado na linha do tempo do vídeo)
import json, re, subprocess, unicodedata, difflib

ORIG = 'audio/narracao_original.wav'
W = json.load(open('audio/whisper_words.json'))
GAP_AT, GAP = 61.5, 1.0      # pausa extra antes do locutor (carro chegando)
C01 = 2.2                    # avião pousando, sem fala
HOLD = 1.0                   # respiro no fim

# [cena, chave, texto, (início, fim) da fala no áudio original]
FRASES = [
    ('c02', 'o02', '*Chegamos! Finalmente, hein?', (0.70, 2.63)),
    ('n01', 'n01', 'Nem *acredito, cara!', (3.00, 4.77)),
    ('n02', 'n02', 'Bora pedir um Uber pro *hotel?', (5.26, 6.72)),
    ('c03', 'o03', 'Peraí... se eu ligar o *roaming, vai ficar caro demais.', (7.14, 10.02)),
    ('n03', 'n03', 'Na última viagem a *fatura veio mais cara que a passagem!', (10.46, 12.96)),
    ('n04', 'n04', 'E pra comprar chip aqui... olha o tamanho dessa *fila.', (13.40, 16.19)),
    ('c04', 'o04', 'Uai, cara, mas como assim? Você não conhece a *Nomadix?', (16.62, 19.89)),
    ('n05', 'n05', 'Nomadi... o *quê?', (20.30, 21.85)),
    ('n06', 'n06', '*Nomadix! É um *eSIM, um chip digital. Não precisa trocar o seu chip.', (22.34, 27.22)),
    ('n07', 'n07', 'Antes de viajar, eu entrei no *site, escolhi o *destino e os *dias da viagem.', (27.78, 31.85)),
    ('c05', 'o05', 'Recebi o *QR *code, instalei *em *casa...', (32.40, 34.66)),
    ('c06', 'o06', '...e quando desembarquei, foi só ativar. Já tava *conectado.', (35.24, 38.40)),
    ('c07', 'o07', 'Sem *fila, sem trocar *chip e sem susto na *fatura.', (39.03, 42.20)),
    ('n08', 'n08', 'E é *5G, com mais de *190 *destinos: Europa, Estados Unidos, América Latina...', (42.81, 48.18)),
    ('n09', 'n09', '*Sério?! E se der algum problema?', (48.62, 50.72)),
    ('n10', 'n10', 'Tem suporte em *português.', (51.20, 52.42)),
    ('n11', 'n11', 'Pronto. Na próxima viagem, eu vou de *Nomadix.', (52.88, 55.65)),
    ('n12', 'n12', 'Agora pede esse Uber aí, que hoje é por minha conta... a *internet, né? Ah, *Léo!', (55.96, 60.75)),
]
# palavras com tempo fixo (onde o reconhecimento errou o tempo)
FIXO = {'n05': [(20.30, 20.82), (21.24, 21.62), (21.62, 21.85)],
        'n12_fim': [(59.88, 60.25), (60.25, 60.75)]}

def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))

# trechos com voz (silencedetect)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', ORIG, '-af', 'silencedetect=noise=-35dB:d=0.25', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
voz, t = [], 0.0
for a, b in zip(ss, se):
    if a > t: voz.append((t, a))
    t = b

def tempos_palavras(key, texto, ini, fim):
    words = texto.split(' ')
    if key in FIXO: return FIXO[key]
    ws = [w for w in W if w[0] >= ini - 0.4 and w[0] < fim]
    a = [norm(x) for x in words]; b = [norm(w[2]) for w in ws]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    st = [None] * len(words)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): st[blk.a + k] = ws[blk.b + k][0]
    st[0] = ini
    # preenche palavras sem correspondência por interpolação
    for i in range(len(st)):
        if st[i] is None:
            j = next((j for j in range(i + 1, len(st)) if st[j] is not None), None)
            nxt = st[j] if j is not None else fim - 0.25
            st[i] = st[i - 1] + (nxt - st[i - 1]) / ((j if j is not None else len(st)) - i + 1)
    st[0] = max(st[0], ini)
    out = []
    for i, s in enumerate(st):
        e = st[i + 1] if i + 1 < len(st) else fim
        out.append((s, e))
    return out

cenas, falas = [('c01', C01)], {}
cut = 0.30                     # começo da cena c02 no áudio original
OFF = C01 - cut                # atraso do áudio no vídeo
for i, (cid, key, texto, (ini, fim)) in enumerate(FRASES):
    if key == 'n12':
        a = tempos_palavras(key, ' '.join(texto.split(' ')[:-2]), ini, 59.35)
        tw = a + FIXO['n12_fim']
    else:
        tw = tempos_palavras(key, texto, ini, fim)
    nxt = FRASES[i + 1][3][0] if i + 1 < len(FRASES) else None
    end_cut = min(fim + 0.12, nxt - 0.25) if nxt else fim + 0.12
    D = end_cut - cut
    fala_fim = 59.35 if key == 'n12' else fim   # boca do Léo para antes do "Ah, Léo!"
    spans = [(max(a, ini) - cut, min(b, fala_fim) - cut) for a, b in voz if b > ini and a < fala_fim]
    falas[key] = {'t': texto, 'w': [[round(s - cut, 3), round(e - cut, 3)] for s, e in tw],
                  'spans': [[round(a, 3), round(b, 3)] for a, b in spans], 'a': round(ini - cut, 3), 'b': round(fim - cut, 3)}
    cenas.append((cid, round(D, 3)))
    cut = end_cut

# depois do n12: carro (c09) + final (n13) com o locutor, áudio com +GAP a partir de GAP_AT
loc_ini, loc_fim = 62.32 + GAP, 70.35 + GAP
c09_end = loc_ini - 0.15
cenas.append(('c09', round(c09_end - cut, 3)))
n13_D = loc_fim + HOLD - c09_end
cenas.append(('n13', round(n13_D, 3)))
# momentos do locutor dentro do n13: logo, frase, site
falas['n13'] = {'logo': round(62.32 + GAP - c09_end, 3), 'frase': round(63.26 + GAP - c09_end, 3), 'url': round(65.82 + GAP - c09_end, 3)}

total = sum(d for _, d in cenas)
json.dump({'cenas': cenas, 'falas': falas, 'total': total}, open('src/timing.json', 'w'), ensure_ascii=False, indent=1)

# áudio na linha do tempo do vídeo
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', ORIG, '-filter_complex',
    f"[0:a]atrim=0:{GAP_AT},asetpts=PTS-STARTPTS[a];[0:a]atrim={GAP_AT},asetpts=PTS-STARTPTS,adelay={int(GAP*1000)}[b];"
    f"[a][b]concat=n=2:v=0:a=1,adelay={int(OFF*1000)},apad=whole_dur={total}[o]",
    '-map', '[o]', '-ar', '48000', '-ac', '2', 'audio/narracao.wav'], check=True)

for cid, d in cenas: print(cid, d)
print('total', round(total, 2))
for k, f in falas.items():
    if 'w' in f:
        print(k, ' '.join(f"{w.split()[0] if False else w}@{t[0]:.2f}" for w, t in zip(f['t'].split(' '), f['w'])))
