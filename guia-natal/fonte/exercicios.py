# -*- coding: utf-8 -*-
# Biblioteca de exercícios: passos simples, variações, vídeo e desenho (começa -> termina).

G = 90  # linha do chão

def P(**k): return k

STAND = P(head=(60,14), sh=(60,26), hip=(60,54), e1=(62,40), h1=(63,53), e2=(58,40), h2=(57,53),
          k1=(61,72), f1=(62,90), k2=(59,72), f2=(58,90))

def box(x, y, w, h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="#d9c9a8"/>'

EX = [
 dict(nome="Agachamento", emoji="🪑", video="https://www.youtube.com/watch?v=bxq2eVZl9nY",
      passos=["Fique em pé, pés afastados.", "Desça o bumbum como se fosse sentar numa cadeira.", "Suba de novo empurrando o chão."],
      facil="Sente e levante de uma cadeira de verdade.", dificil="Suba dando um pulinho.",
      a=dict(STAND, e1=(72,28), h1=(84,28), e2=(70,30), h2=(82,30)),
      b=P(head=(64,30), sh=(60,42), hip=(44,62), e1=(72,44), h1=(84,44), e2=(70,46), h2=(82,46),
          k1=(68,64), f1=(62,90), k2=(66,66), f2=(58,90))),
 dict(nome="Afundo", emoji="🦵", video="https://youtube.com/watch?v=EPWBo0OPKUs",
      passos=["Dê um passo grande para a frente.", "Desça até o joelho de trás quase tocar o chão.", "Volte e troque de perna."],
      facil="Segure na parede para ter equilíbrio.", dificil="Troque de perna com um pulinho.",
      a=dict(STAND, e1=(55,42), h1=(60,54), e2=(65,42), h2=(60,54)),
      b=P(head=(60,32), sh=(60,44), hip=(60,70), e1=(53,58), h1=(60,70), e2=(67,58), h2=(60,70),
          k1=(80,70), f1=(82,90), k2=(48,88), f2=(32,90))),
 dict(nome="Flexão de braço", emoji="💪", video="https://www.youtube.com/watch?v=NZM9dui2MZo",
      passos=["Mãos no chão, corpo reto como uma tábua.", "Desça o peito perto do chão.", "Empurre o chão e suba."],
      facil="Faça com os joelhos no chão ou na parede.", dificil="Coloque os pés em cima de um degrau.",
      a=P(head=(93,52), sh=(84,57), hip=(52,72), e1=(84,74), h1=(84,90), e2=(82,74), h2=(82,90),
          k1=(36,80), f1=(18,89), k2=(36,80), f2=(18,89)),
      b=P(head=(94,77), sh=(84,81), hip=(52,85), e1=(73,86), h1=(84,90), e2=(71,86), h2=(82,90),
          k1=(36,86), f1=(18,89), k2=(36,86), f2=(18,89))),
 dict(nome="Prancha", emoji="🧱", video="https://www.youtube.com/watch?v=9dn5Fb3cSoE",
      passos=["Cotovelos no chão, embaixo dos ombros.", "Estique o corpo reto, sem deixar a barriga cair.", "Fique parado contando o tempo."],
      facil="Deixe os joelhos apoiados no chão.", dificil="Encoste a mão no ombro oposto, trocando.",
      a=P(head=(93,69), sh=(84,73), hip=(56,82), e1=(84,90), h1=(100,90), e2=(82,90), h2=(98,90),
          k1=(40,90), f1=(24,82), k2=(40,90), f2=(24,82)),
      b=P(head=(93,67), sh=(84,72), hip=(52,79), e1=(84,90), h1=(100,90), e2=(82,90), h2=(98,90),
          k1=(36,84), f1=(18,89), k2=(36,84), f2=(18,89))),
 dict(nome="Ponte de glúteo", emoji="🌉", video="https://www.youtube.com/watch?v=bI-tvb6gxLw",
      passos=["Deite de barriga para cima, pés no chão.", "Levante o bumbum bem alto.", "Aperte o bumbum e desça devagar."],
      facil="Segure 2 segundos lá em cima.", dificil="Faça com uma perna só.",
      a=P(head=(16,82), sh=(28,87), hip=(60,88), e1=(40,89), h1=(52,89), e2=(40,89), h2=(52,89),
          k1=(78,68), f1=(88,89), k2=(76,68), f2=(86,89)),
      b=P(head=(16,82), sh=(28,86), hip=(60,64), e1=(40,89), h1=(52,89), e2=(40,89), h2=(52,89),
          k1=(82,62), f1=(88,89), k2=(80,62), f2=(86,89))),
 dict(nome="Polichinelo", emoji="⭐", video="https://www.youtube.com/watch?v=l-60Ky-FJf4", front=True,
      passos=["Fique em pé, braços para baixo.", "Pule abrindo pernas e braços, como uma estrela.", "Pule de novo fechando tudo."],
      facil="Sem pular: abra uma perna de cada vez.", dificil="Faça mais rápido e por mais tempo.",
      a=P(head=(60,14), sh=(60,26), hip=(60,54), e1=(66,40), h1=(68,54), e2=(54,40), h2=(52,54),
          k1=(63,72), f1=(64,90), k2=(57,72), f2=(56,90)),
      b=P(head=(60,12), sh=(60,24), hip=(60,52), e1=(72,14), h1=(78,2), e2=(48,14), h2=(42,2),
          k1=(70,70), f1=(80,88), k2=(50,70), f2=(40,88))),
 dict(nome="Escalador", emoji="⛰️", video="https://www.youtube.com/watch?v=DTVVwQs-zoM",
      passos=["Fique na posição de flexão, braços esticados.", "Traga um joelho para perto do peito.", "Troque de perna rápido, como se corresse."],
      facil="Faça devagar com as mãos numa cadeira.", dificil="Faça bem rápido.",
      a=P(head=(93,52), sh=(84,57), hip=(52,72), e1=(84,74), h1=(84,90), e2=(82,74), h2=(82,90),
          k1=(36,80), f1=(18,89), k2=(36,80), f2=(18,89)),
      b=P(head=(93,52), sh=(84,57), hip=(54,70), e1=(84,74), h1=(84,90), e2=(82,74), h2=(82,90),
          k1=(72,76), f1=(58,86), k2=(36,80), f2=(18,89))),
 dict(nome="Burpee", emoji="🐸", video="https://www.youtube.com/watch?v=qxt5zeo2v8s",
      passos=["Agache e coloque as mãos no chão.", "Jogue os pés para trás e volte.", "Levante e dê um pulo com os braços para cima."],
      facil="Sem pulo: dê um passo para trás de cada vez.", dificil="Faça uma flexão no meio.",
      a=P(head=(76,52), sh=(70,58), hip=(52,62), e1=(76,74), h1=(78,90), e2=(74,74), h2=(76,90),
          k1=(66,72), f1=(54,90), k2=(64,72), f2=(52,90)),
      b=P(head=(60,8), sh=(60,20), hip=(60,48), e1=(64,8), h1=(66,-4), e2=(56,8), h2=(54,-4),
          k1=(61,66), f1=(62,82), k2=(59,66), f2=(58,82))),
 dict(nome="Remada com mochila", emoji="🎒", video="https://www.youtube.com/watch?v=mFaqJdGHCR0",
      passos=["Segure uma mochila com peso.", "Incline o corpo para a frente com as costas retas.", "Puxe a mochila até a barriga e desça."],
      facil="Use garrafas de água no lugar da mochila.", dificil="Coloque mais peso na mochila.",
      a=P(head=(86,36), sh=(76,42), hip=(50,56), e1=(78,56), h1=(78,68), e2=(76,56), h2=(76,68),
          k1=(58,72), f1=(54,90), k2=(56,72), f2=(52,90), prop=lambda p: box(70,66,16,12)),
      b=P(head=(86,36), sh=(76,42), hip=(50,56), e1=(62,46), h1=(68,58), e2=(60,46), h2=(66,58),
          k1=(58,72), f1=(54,90), k2=(56,72), f2=(52,90), prop=lambda p: box(60,56,16,12))),
 dict(nome="Tríceps na cadeira", emoji="🪑", video="https://www.youtube.com/watch?v=gAvstToO_hg",
      passos=["Sente na beirada da cadeira e apoie as mãos nela.", "Tire o bumbum da cadeira e desça dobrando os cotovelos.", "Empurre e suba."],
      facil="Deixe os joelhos bem dobrados.", dificil="Estique as pernas.",
      pre=box(14,58,26,6) + '<rect x="16" y="64" width="4" height="26" fill="#bba67f"/><rect x="34" y="64" width="4" height="26" fill="#bba67f"/>',
      a=P(head=(48,22), sh=(46,34), hip=(46,60), e1=(42,47), h1=(38,58), e2=(42,47), h2=(38,58),
          k1=(72,60), f1=(74,90), k2=(70,60), f2=(72,90)),
      b=P(head=(48,36), sh=(46,48), hip=(46,74), e1=(32,50), h1=(38,58), e2=(32,50), h2=(38,58),
          k1=(72,68), f1=(74,90), k2=(70,68), f2=(72,90))),
 dict(nome="Abdominal bicicleta", emoji="🚲", video="https://www.youtube.com/watch?v=fjIhgwe_htI",
      passos=["Deite de barriga para cima, mãos atrás da cabeça.", "Leve o cotovelo até o joelho do outro lado.", "Troque de lado, como se pedalasse."],
      facil="Faça só o abdominal curto, subindo os ombros.", dificil="Faça bem devagar, 2 segundos de cada lado.",
      a=P(head=(22,78), sh=(32,84), hip=(60,88), e1=(26,74), h1=(18,78), e2=(26,74), h2=(18,78),
          k1=(74,74), f1=(90,76), k2=(72,74), f2=(88,76)),
      b=P(head=(30,70), sh=(38,78), hip=(60,88), e1=(46,70), h1=(26,72), e2=(32,68), h2=(26,72),
          k1=(56,68), f1=(70,74), k2=(78,82), f2=(96,80))),
 dict(nome="Subida no degrau", emoji="🪜", video="https://www.youtube.com/watch?v=-LHgjtR71xY",
      passos=["Fique na frente de um degrau firme.", "Suba com um pé e depois com o outro.", "Desça devagar e troque a perna."],
      facil="Use um degrau baixo e segure na parede.", dificil="Ao subir, levante o joelho até a barriga.",
      pre=box(64,74,40,16),
      a=P(head=(48,16), sh=(48,28), hip=(48,54), e1=(50,42), h1=(51,54), e2=(46,42), h2=(45,54),
          k1=(62,64), f1=(70,74), k2=(47,72), f2=(46,90)),
      b=P(head=(80,0), sh=(80,12), hip=(80,40), e1=(82,26), h1=(83,38), e2=(78,26), h2=(77,38),
          k1=(81,58), f1=(82,74), k2=(79,58), f2=(78,74))),
 dict(nome="Corrida parada", emoji="🏃", video="https://www.youtube.com/watch?v=MKlVqYZ2q50",
      passos=["Fique em pé no mesmo lugar.", "Corra sem sair do lugar, levantando os joelhos.", "Mexa os braços como se estivesse correndo."],
      facil="Só marche no lugar, sem pular.", dificil="Levante os joelhos bem alto e rápido.",
      a=STAND,
      b=P(head=(60,12), sh=(60,24), hip=(60,52), e1=(48,36), h1=(54,46), e2=(70,32), h2=(76,22),
          k1=(76,52), f1=(74,70), k2=(59,70), f2=(58,88))),
 dict(nome="Super-homem", emoji="🦸", video="https://www.youtube.com/watch?v=jQbyjhC0HjY",
      passos=["Deite de barriga para baixo, braços esticados à frente.", "Levante braços e pernas ao mesmo tempo.", "Segure um pouquinho e desça."],
      facil="Levante só os braços ou só as pernas.", dificil="Segure 3 segundos lá em cima.",
      a=P(head=(84,84), sh=(74,87), hip=(46,88), e1=(90,89), h1=(104,89), e2=(90,89), h2=(104,89),
          k1=(30,89), f1=(14,89), k2=(30,89), f2=(14,89)),
      b=P(head=(85,76), sh=(74,82), hip=(46,88), e1=(88,76), h1=(102,70), e2=(88,76), h2=(102,70),
          k1=(30,84), f1=(14,78), k2=(30,84), f2=(14,78))),
]

VIDEOS_TREINO = [
 ("HIIT de 20 min sem pulos (iniciante)", "https://www.youtube.com/watch?v=Ga6z8DpoRy4", "Para o Treino B"),
 ("Caminhada em casa de 30 min", "https://m.youtube.com/watch?v=EbTOq0mtywU", "Para o dia de Cardio"),
 ("Alongamento para iniciantes (15 min)", "https://www.youtube.com/watch?v=7nn2Q704IPI", "Para o dia de Descanso"),
]

def _line(a, b, color, w=6):
    return f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="{color}" stroke-width="{w}" stroke-linecap="round"/>'

def figure(p, pre="", main="#1f4d3a", far="#8fb39b", skin="#e7b75f"):
    s = '<svg viewBox="0 -14 120 108" class="fig">'
    s += f'<line x1="2" y1="{G+3}" x2="118" y2="{G+3}" stroke="#d6cdbb" stroke-width="2"/>'
    s += pre
    if p.get("prop"): pass
    s += _line(p["hip"], p["k2"], far) + _line(p["k2"], p["f2"], far)
    s += _line(p["sh"], p["e2"], far, 5) + _line(p["e2"], p["h2"], far, 5)
    s += _line(p["sh"], p["hip"], main, 8)
    s += _line(p["hip"], p["k1"], main) + _line(p["k1"], p["f1"], main)
    if p.get("prop"): s += p["prop"](p)
    s += _line(p["sh"], p["e1"], main, 5) + _line(p["e1"], p["h1"], main, 5)
    hx, hy = p["head"]
    s += f'<circle cx="{hx}" cy="{hy}" r="7" fill="{skin}" stroke="{main}" stroke-width="2"/>'
    s += '</svg>'
    return s
