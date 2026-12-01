# -*- coding: utf-8 -*-
import datetime, html, os, io
import segno
from data import RECIPES, CAT_NAME
from exercicios import EX, VIDEOS_TREINO, figure

HERE = os.path.dirname(os.path.abspath(__file__))
R = {r["id"]: r for r in RECIPES}
EXN = {x["nome"]: x for x in EX}
e = html.escape
def img(i): return f"img/{i}.jpg"

def qr(url, cls="qr"):
    q = segno.make(url, error="m")
    b = io.BytesIO(); q.save(b, kind="svg", scale=4, border=1, dark="#1f4d3a", xmldecl=False, svgns=True)
    return f'<a href="{url}" class="{cls}">{b.getvalue().decode()}</a>'

pages = []          # (body, cls, footer, anchor)
def page(body, cls="", footer=True, anchor=None):
    pages.append((body, cls, footer, anchor))

STAR = '<svg class="star" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2H22l-6 4.6 2.3 7.2L12 16.6 5.7 21l2.3-7.2-6-4.6h7.6z"/></svg>'
MEAL_ICON = {"Café da manhã":"☀️","Lanche da manhã":"🍎","Almoço":"🍽️","Café da tarde":"☕","Jantar":"🌆","Ceia":"🌙","Ceia de Natal":"🎄"}

TREINOS = {
  "A": dict(nome="Treino A", sub="Força no corpo todo", emoji="💪",
            ex=[("Agachamento","15 vezes"),("Flexão de braço","10 vezes"),("Afundo","10 cada perna"),
                ("Remada com mochila","12 vezes"),("Prancha","30 segundos"),("Polichinelo","40 segundos")]),
  "B": dict(nome="Treino B", sub="Queima rápida (HIIT)", emoji="🔥",
            ex=[("Polichinelo","40 segundos"),("Escalador","30 segundos"),("Agachamento","40 segundos"),
                ("Burpee","30 segundos"),("Corrida parada","40 segundos"),("Abdominal bicicleta","40 segundos")]),
  "C": dict(nome="Treino C", sub="Bumbum, costas e braços", emoji="🍑",
            ex=[("Ponte de glúteo","15 vezes"),("Subida no degrau","12 cada perna"),("Tríceps na cadeira","12 vezes"),
                ("Super-homem","12 vezes"),("Remada com mochila","12 vezes"),("Abdominal bicicleta","20 vezes")]),
  "D": dict(nome="Cardio", sub="Caminhar rápido", emoji="🚶",
            ex=[("Caminhada rápida (rua, esteira ou vídeo)","35 a 45 min"),("Alongar no final","5 min")]),
  "E": dict(nome="Descanso", sub="Descanso ativo", emoji="🧘",
            ex=[("Caminhada leve","20 a 30 min"),("Alongamento ou yoga","15 min")]),
}

# ================= CAPA =================
page(f"""
<div class="cover" style="background-image:url({img('1640772')})">
  <div class="cover-shade"></div>
  <div class="cover-top">{STAR}<span>EDIÇÃO ESPECIAL DE NATAL</span>{STAR}</div>
  <div class="cover-main">
    <div class="cover-kicker">O plano completo, dia a dia</div>
    <h1>Guia para<br>perder <span>10 quilos</span></h1>
    <p class="cover-sub">Comece hoje e chegue ao <b>Natal até 5 kg mais leve</b> —<br>com o caminho pronto para conquistar os 10 kg.</p>
    <div class="cover-pills"><span>🍽️ Cardápio de 24 dias</span><span>🥗 30 receitas com foto</span><span>🏃 Treinos com vídeo</span><span>✅ Fácil de seguir</span></div>
  </div>
  <div class="cover-foot">Sem passar fome · Sem academia · Sem remédio</div>
</div>""", "p-cover", footer=False)

# ================= COMO USAR =================
page(f"""
<div class="inner">
<div class="eyebrow">👋 Bem-vindo(a)</div>
<h2 class="h2">Como usar este guia</h2>
<p class="lead">É muito simples. Todo dia você faz só <b>4 coisas</b>:</p>
<div class="how">
  <div><div class="how-ico">🍽️</div><b>1. Coma o que está no cardápio</b><p>Cada dia tem 6 refeições. É só olhar a página do dia e fazer.</p></div>
  <div><div class="how-ico">💧</div><b>2. Beba água</b><p>8 copos por dia. Pinte uma gotinha a cada copo.</p></div>
  <div><div class="how-ico">🏃</div><b>3. Faça o treino do dia</b><p>De 20 a 40 minutos, em casa. Tem desenho e vídeo de cada exercício.</p></div>
  <div><div class="how-ico">😴</div><b>4. Durma bem</b><p>De 7 a 8 horas. Dormir também ajuda a emagrecer.</p></div>
</div>
<h3 class="h3">Os símbolos do guia</h3>
<div class="legend">
  <div><span class="tag">R13</span><p>É o número de uma <b>receita</b>. Procure esse número na parte de receitas.</p></div>
  <div><span class="tk tkAbg">A</span><p>É o <b>treino do dia</b>. Cada letra tem uma cor.</p></div>
  <div><span class="qrmini">▶</span><p>É um <b>vídeo</b>. Aponte a câmera do celular para o quadradinho ou clique no link.</p></div>
  <div><span class="drop">💧</span><p>É um <b>copo de água</b>. Marque cada copo que você beber.</p></div>
</div>
<div class="box red mt"><h4>⚠️ Antes de começar</h4><p>Fale com seu médico ou nutricionista, principalmente se você tiver diabetes, pressão alta, problema no coração ou nos rins, ou se tomar algum remédio. Este guia não é para grávidas, mães que amamentam e menores de 18 anos.</p></div>
</div>""", anchor="como")

# placeholder TOC (filled later)
page("__TOC__", anchor="toc")

# ================= O QUE ESPERAR =================
bars = [("Semana 1", 2.0, "−1,5 a −2,5 kg"), ("Semana 2", 3.2, "−1 kg"), ("Semana 3", 4.2, "−1 kg"), ("Natal 🎄", 5.0, "até −5 kg"),
        ("Janeiro", 7.5, "−2 a −3 kg"), ("Fevereiro", 9.0, "−1,5 a −2 kg"), ("Março", 10.0, "−10 kg 🏆")]
bh = "".join(f'<div class="bar"><em>{lab}</em><div class="bar-col"><i style="height:{v*10}%"></i></div><b>{e(t)}</b></div>' for (t,v,lab) in [(b[0],b[1],b[2]) for b in bars])
page(f"""
<div class="band" style="background-image:url({img('1099680')})"></div>
<div class="inner">
<div class="eyebrow">🎯 A sua meta</div>
<h2 class="h2">Como você vai perder os 10 quilos</h2>
<p class="lead">O corpo emagrece um pouquinho por semana. No começo é mais rápido, porque ele também solta o inchaço. Veja o caminho:</p>
<div class="bars">{bh}</div>
<p class="note">Quanto já perdeu no total. Cada corpo é diferente: os números são uma média para quem segue o plano direitinho.</p>
<div class="cols2 mt">
  <div class="box green"><h4>✅ Até o Natal (24 dias)</h4><p>Você vai perder <b>até 5 kg</b>, desinchar, ter mais energia e ver a roupa ficando mais folgada.</p></div>
  <div class="box cream"><h4>🏆 Os 10 kg completos</h4><p>Continuando o plano depois do Natal (está tudo explicado no final do guia), você chega aos <b>10 kg em 10 a 14 semanas</b>.</p></div>
</div>
<p class="small mt">Por que não 10 kg em 24 dias? Porque isso exigiria passar fome, perder músculo e ganhar tudo de volta (o famoso efeito sanfona). Aqui você emagrece e <b>não volta a engordar</b>.</p>
</div>""", anchor="meta")

# ================= REGRAS =================
regras = [("🍗","Coma proteína em toda refeição","Ovo, frango, peixe, iogurte e feijão deixam a barriga cheia por mais tempo."),
 ("🥦","Metade do prato é verdura","Salada e legumes podem comer à vontade."),
 ("💧","Beba 8 copos de água","Um copo ao acordar e um antes de cada refeição."),
 ("🥤","Nada de refrigerante","Nem suco de caixinha, nem bebida alcoólica. Prefira água com limão."),
 ("🍬","Doce só da receita","Quer doce? Faça o bolo de caneca (R10) ou coma uma fruta."),
 ("😴","Durma 7 a 8 horas","Quem dorme pouco sente mais fome no dia seguinte."),
 ("👟","Mexa-se todo dia","Treino do dia + andar bastante (8 mil passos)."),
 ("📦","Prepare a comida no domingo","Comida pronta na geladeira = menos tentação."),
 ("🐢","Coma devagar","Mastigue bem, sem celular e sem TV."),
 ("❤️","Errou? Recomece","Na próxima refeição você volta para o plano. Sem culpa e sem ficar sem comer.")]
items = "".join(f'<div class="rule"><span class="remoji">{a}</span><div><h4>{e(t)}</h4><p>{e(d)}</p></div></div>' for a,t,d in regras)
page(f"""<div class="inner"><div class="eyebrow">⭐ O segredo</div><h2 class="h2">As 10 regras de ouro</h2>
<p class="lead">Se você lembrar só de uma página do guia, lembre desta.</p><div class="rules">{items}</div></div>""", anchor="regras")

# ================= SEMÁFORO =================
def foodcol(cls, title, sub, items, photo):
    lis = "".join(f"<li>{x}</li>" for x in items)
    return f'<div class="sem {cls}"><div class="sem-ph" style="background-image:url({img(photo)})"></div><div class="sem-h"><span class="light"></span><div><b>{title}</b><em>{sub}</em></div></div><ul>{lis}</ul></div>'
page(f"""<div class="inner"><div class="eyebrow">🚦 O semáforo da comida</div><h2 class="h2">Pode, pouco ou não pode?</h2>
<p class="lead">Igual ao sinal de trânsito: <b>verde</b> pode passar, <b>amarelo</b> com cuidado, <b>vermelho</b> pare.</p>
<div class="semgrid">
{foodcol("g","VERDE: pode à vontade","coma quanto quiser",["🥬 Folhas e saladas","🥒 Pepino, tomate, abobrinha","🥦 Brócolis e couve-flor","🍵 Chá e café sem açúcar","🍋 Limão e temperos","💧 Água e água com gás"],"1435904")}
{foodcol("y","AMARELO: com medida","só a porção do cardápio",["🍚 Arroz integral (4 colheres)","🫘 Feijão (1 concha)","🍠 Batata-doce","🍌 Frutas (3 por dia)","🥑 Abacate e castanhas","🫒 Azeite (1 colherzinha)"],"1640775")}
{foodcol("r","VERMELHO: evite","fora até o Natal",["🥤 Refrigerante e suco de caixinha","🍰 Doces e bolos","🍟 Frituras e salgadinhos","🌭 Salsicha, presunto, bacon","🍞 Pão branco e biscoito","🍺 Bebida alcoólica"],"1251198")}
</div></div>""", anchor="semaforo")

# ================= PRATO =================
page(f"""<div class="inner"><div class="eyebrow">🍽️ O prato certo</div><h2 class="h2">Como montar o prato</h2>
<div class="plate-wrap">
  <svg viewBox="0 0 200 200" class="plate">
    <circle cx="100" cy="100" r="96" fill="#fff" stroke="#e4ddd0" stroke-width="4"/>
    <path d="M100 100 L100 12 A88 88 0 0 1 100 188 Z" fill="#7aa874"/>
    <path d="M100 100 L100 188 A88 88 0 0 1 12 100 Z" fill="#e7b75f"/>
    <path d="M100 100 L12 100 A88 88 0 0 1 100 12 Z" fill="#c9604c"/>
    <text x="142" y="92" text-anchor="middle" font-size="26">🥦🥗</text>
    <text x="142" y="118" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">METADE</text>
    <text x="142" y="132" text-anchor="middle" fill="#fff" font-size="9">verduras</text>
    <text x="58" y="60" text-anchor="middle" font-size="22">🍗</text>
    <text x="58" y="80" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">PROTEÍNA</text>
    <text x="58" y="136" text-anchor="middle" font-size="22">🍚</text>
    <text x="58" y="156" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">ARROZ/BATATA</text>
  </svg>
  <div class="hand">
    <h4 class="mt0">Use a mão para medir ✋</h4>
    <div class="handrow"><span>✋</span><p><b>Palma da mão</b> = tamanho da carne, frango ou peixe</p></div>
    <div class="handrow"><span>✊</span><p><b>Mão fechada</b> = arroz, batata ou macarrão</p></div>
    <div class="handrow"><span>🙌</span><p><b>Duas mãos abertas</b> = salada e legumes (ou mais!)</p></div>
    <div class="handrow"><span>👍</span><p><b>Ponta do dedão</b> = azeite, pasta de amendoim</p></div>
  </div>
</div>
<h3 class="h3">Que horas comer?</h3>
<div class="timeline">
  <div><i>☀️</i><b>07:00</b><span>Café da manhã</span></div>
  <div><i>🍎</i><b>10:00</b><span>Lanche da manhã</span></div>
  <div><i>🍽️</i><b>12:30</b><span>Almoço</span></div>
  <div><i>☕</i><b>16:00</b><span>Café da tarde</span></div>
  <div><i>🌆</i><b>19:30</b><span>Jantar</span></div>
  <div><i>🌙</i><b>21:30</b><span>Ceia</span></div>
</div>
<div class="water mt">
  <div class="water-ph" style="background-image:url({img('3794165')})"></div>
  <div><h4>💧 A regra da água</h4><p>Beba <b>8 copos</b> por dia (2 litros). Dica fácil: encha uma garrafa de 1 litro de manhã e outra à tarde. Quando as duas acabarem, missão cumprida!</p>
  <div class="cups">{''.join('<span>🥛</span>' for _ in range(8))}</div></div>
</div>
</div>""", anchor="prato")

# ================= COMPRAS =================
compras = {
 "🍗 Proteínas": ["Peito de frango (2 kg)", "Carne moída magra – patinho (1 kg)", "Peixe: tilápia ou merluza", "Ovos (2 dúzias)", "Atum e sardinha em água", "Iogurte natural", "Queijo branco ou ricota", "Leite desnatado"],
 "🥬 Feira": ["Alface, rúcula, couve, espinafre", "Tomate, pepino, cebola, alho", "Abobrinha, chuchu, cenoura", "Brócolis, couve-flor, abóbora", "Batata-doce", "Banana, maçã, laranja, mamão", "Morango, kiwi, abacaxi, limão", "Abacate e gengibre"],
 "🫘 Armário": ["Arroz integral e quinoa", "Feijão e grão-de-bico", "Aveia", "Goma de tapioca", "Pão integral e rap10 integral", "Macarrão integral", "Chia e castanhas", "Cacau em pó 100%"],
 "🧂 Temperos": ["Azeite", "Páprica, orégano, cominho", "Alecrim e cheiro-verde", "Mostarda", "Molho de tomate caseiro", "Chá de camomila e erva-cidreira", "Canela e cúrcuma", "Potes para marmita"],
}
cols = "".join(f'<div class="shop"><h4>{k}</h4><ul>' + "".join(f'<li><i></i>{e(x)}</li>' for x in v) + '</ul></div>' for k,v in compras.items())
page(f"""<div class="band" style="background-image:url({img('1132047')})"></div>
<div class="inner"><div class="eyebrow">🛒 Mercado</div><h2 class="h2">Lista de compras da semana</h2>
<p class="lead sm">Leve esta lista ao mercado e marque o que já pegou. Repita toda semana.</p>
<div class="shopgrid">{cols}</div>
<div class="box green mt"><h4>📦 Domingo é dia de preparar</h4><p>Cozinhe o frango e desfie · faça arroz e feijão para 4 dias · lave as folhas · cozinhe 6 ovos · pique as frutas em potes. Assim a semana fica fácil.</p></div>
</div>""", anchor="compras")

# ================= DIVISOR =================
def divider(emoji, title, sub, image, anchor):
    page(f"""<div class="divider" style="background-image:url({img(image)})"><div class="div-shade"></div>
<div class="div-text"><div class="div-emoji">{emoji}</div><h2>{title}</h2><p>{sub}</p></div></div>""", "p-full", footer=False, anchor=anchor)

divider("🍽️", "Cardápio dia a dia", "O que comer em cada refeição, de 1 a 24 de dezembro.", "793765", "cardapio")

# ================= PLANO DIÁRIO =================
WD = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"]
lanche_m = [("r",7), ("t","1 fruta + 5 castanhas","🍎"), ("r",8), ("r",11), ("t","1 iogurte natural + 1 colher de aveia","🥣"), ("r",7), ("t","1 fatia de mamão com chia","🍈")]
cafe_t = [("r",9), ("t","1 pão integral com queijo branco + café","🥪"), ("r",12), ("r",10), ("t","1 ovo cozido + 1 fruta","🥚"), ("r",11), ("t","Crepioca simples (1 ovo + 1 colher de tapioca)","🫓")]
WK = {0:"A", 1:"B", 2:"C", 3:"D", 4:"A", 5:"B", 6:"E"}

def meal(kv, extra=""):
    if kv[0] == "r":
        r = R[kv[1]]
        return f'<div class="th" style="background-image:url({img(r["img"])})"></div>', f'<span class="tag">R{kv[1]:02d}</span> {e(r["nome"])}{extra}'
    return f'<div class="th emo">{kv[2]}</div>', e(kv[1]) + extra

def rounds(d):
    if d <= 7: return 3
    if d <= 21: return 4
    return 5

days = []
start = datetime.date(2026, 12, 1)
for d in range(1, 25):
    dt = start + datetime.timedelta(days=d-1)
    tk = "E" if d == 24 else WK[dt.weekday()]
    m = [("Café da manhã", meal(("r", 1 + (d-1) % 6))),
         ("Lanche da manhã", meal(lanche_m[(d-1) % 7])),
         ("Almoço", meal(("r", 13 + ((d-1)*3) % 8), " <small>+ salada à vontade</small>")),
         ("Café da tarde", meal(cafe_t[(d+2) % 7])),
         ("Jantar", meal(("r", 21 + ((d-1)*5) % 6))),
         ("Ceia", meal(("r", 28 + (d-1) % 3)))]
    if d == 24:
        m[4] = ("Ceia de Natal", meal(("r", 27), " <small>+ saladas e legumes (veja a página do Natal)</small>"))
        m[5] = ("Ceia", meal(("t", "Sobremesa: 1 fatia fina de panetone OU salada de frutas", "🎁")))
    t = TREINOS[tk]
    if tk in "ABC":
        tt = f'<b>{t["nome"]} · {t["sub"]}</b> — repita o circuito <b>{rounds(d)} vezes</b>'
    elif tk == "D":
        tt = f'<b>Cardio</b> — caminhe rápido de 35 a 45 minutos'
    else:
        tt = '<b>Descanso ativo</b> — caminhada leve + alongamento'
    days.append(dict(d=d, dt=dt, wd=WD[dt.weekday()], meals=m, tt=tt, tk=tk))

TKL = {"A":"A","B":"B","C":"C","D":"🚶","E":"🧘"}
first_cardapio = True
for i in range(0, 24, 2):
    cards = ""
    for day in days[i:i+2]:
        rows = "".join(f'<tr><td class="ic">{MEAL_ICON[n]}</td><td class="ml">{n}</td><td class="tc">{th}</td><td>{x}</td></tr>' for n,(th,x) in day["meals"])
        cards += f"""
<div class="day">
  <div class="day-h"><div class="day-n">DIA<b>{day['d']:02d}</b></div><div><div class="day-w">{day['wd']}</div><div class="day-dt">{day['dt'].day} de dezembro</div></div>
  <div class="checks"><span>Água</span>{''.join('<i>💧</i>' for _ in range(8))}</div></div>
  <table class="menu">{rows}</table>
  <div class="day-t"><span class="tk tk{day['tk']}bg">{TKL[day['tk']]}</span><div>{day['tt']}</div><span class="done">Feito ☐</span></div>
</div>"""
    page(f'<div class="inner dinner"><div class="eyebrow">🍽️ Cardápio · semana {(days[i]["d"]-1)//7+1}</div>{cards}</div>')

# ================= TREINOS =================
divider("🏃", "Treinos em casa", "Sem academia e sem aparelhos. Com desenho e vídeo de cada exercício.", "2294361", "treinos")

cal = "".join(f'<div class="cal tk{d["tk"]}bg"><b>{d["d"]:02d}</b><span>{d["wd"][:3]}</span><em>{TREINOS[d["tk"]]["emoji"]} {TREINOS[d["tk"]]["nome"]}</em></div>' for d in days)
def tcard(k):
    t = TREINOS[k]
    rows = "".join(f'<li><span>{e(a)}</span><b>{e(b)}</b></li>' for a,b in t["ex"])
    return f'<div class="tcard tk{k}bd"><h4>{t["emoji"]} {t["nome"]}</h4><p class="muted">{t["sub"]}</p><ul>{rows}</ul></div>'
page(f"""<div class="inner"><div class="eyebrow">📅 Calendário</div><h2 class="h2">Qual treino fazer em cada dia</h2>
<div class="calgrid">{cal}</div>
<h3 class="h3">Como fazer o treino em 3 passos</h3>
<div class="how3">
 <div><div class="how-ico">🤸</div><b>1. Esquente (5 min)</b><p>Marche no lugar e gire braços e ombros.</p></div>
 <div><div class="how-ico">🔁</div><b>2. Faça o circuito</b><p>Faça os 6 exercícios, um depois do outro. Descanse 1 minuto. Repita quantas vezes o dia pedir (3, 4 ou 5).</p></div>
 <div><div class="how-ico">🧘</div><b>3. Alongue (5 min)</b><p>Estique pernas, braços e costas devagar.</p></div>
</div>
<div class="tgrid">{''.join(tcard(k) for k in 'ABCDE')}</div>
</div>""", anchor="calendario")

def excard(x):
    return f"""<div class="exc">
  <div class="exc-h"><span>{x['emoji']}</span><h4>{e(x['nome'])}</h4></div>
  <div class="exc-figs"><div><em>1. Começa assim</em>{figure(x['a'], x.get('pre',''))}</div><div class="arrow">➜</div><div><em>2. Vai até aqui</em>{figure(x['b'], x.get('pre',''))}</div></div>
  <ol>{''.join(f'<li>{e(s)}</li>' for s in x['passos'])}</ol>
  <div class="exc-var"><span class="v1">😊 Mais fácil: {e(x['facil'])}</span><span class="v3">🔥 Mais difícil: {e(x['dificil'])}</span></div>
  <div class="exc-vid">{qr(x['video'])}<div><b>▶ Assista ao vídeo</b><a href="{x['video']}">{e(x['video'].replace('https://',''))}</a><small>Aponte a câmera do celular para o código.</small></div></div>
</div>"""
for i in range(0, len(EX), 4):
    chunk = EX[i:i+4]
    extra = ""
    if len(chunk) < 4:
        vids = "".join(f'<div class="vrow">{qr(u)}<div><b>▶ {e(t)}</b><em>{e(s)}</em><a href="{u}">{e(u.replace("https://",""))}</a></div></div>' for t,u,s in VIDEOS_TREINO)
        extra = f'<div class="vidbox"><h4>🎬 Treinos completos para fazer junto com o vídeo</h4>{vids}</div>'
    page(f'<div class="inner"><div class="eyebrow">🏋️ Exercícios passo a passo</div><div class="exgrid">{"".join(excard(x) for x in chunk)}</div>{extra}</div>', anchor="exercicios" if i == 0 else None)

page(f"""<div class="inner"><div class="eyebrow">🔄 Trocas de treino</div><h2 class="h2">Não deu para fazer o treino do dia?</h2>
<p class="lead">Sem problema! Escolha uma destas atividades no lugar:</p>
<div class="photo-row">
  <div style="background-image:url({img('3768916')})"><span>🚴 Bicicleta ou esteira</span></div>
  <div style="background-image:url({img('3823039')})"><span>🧘 Yoga e alongamento</span></div>
  <div style="background-image:url({img('1552242')})"><span>🔥 Funcional</span></div>
  <div style="background-image:url({img('4162449')})"><span>🥊 Luta ou boxe</span></div>
</div>
<table class="tbl wide">
<tr><th>No lugar de…</th><th>Você pode fazer…</th><th>Por quanto tempo</th></tr>
<tr><td>💪 Treino A ou 🍑 C</td><td>Academia: 6 exercícios para o corpo todo</td><td>45 min</td></tr>
<tr><td>🔥 Treino B</td><td>Bicicleta: 30 segundos rápido + 1 minuto devagar, 10 vezes</td><td>20 min</td></tr>
<tr><td>🔥 Treino B</td><td>Pular corda: 1 minuto pulando + 30 segundos parado</td><td>15 min</td></tr>
<tr><td>🚶 Cardio</td><td>Dançar, nadar, andar de bicicleta ou subir escada</td><td>40 min</td></tr>
<tr><td>🧘 Descanso</td><td>Yoga, pilates ou alongamento com vídeo</td><td>20 min</td></tr>
</table>
<div class="cols2 mt">
<div class="box green"><h4>👟 Conte seus passos</h4><p>Além do treino, ande <b>8 mil passos</b> por dia (o celular conta para você). Use escada, desça um ponto antes do ônibus, ande enquanto fala ao telefone.</p></div>
<div class="box red"><h4>🛑 Doeu? Pare.</h4><p>Cansaço é normal. Dor forte não é. Se doer, faça a versão mais fácil. Se continuar doendo, procure um profissional.</p></div>
</div></div>""")

# ================= RECEITAS =================
divider("🥗", "30 receitas", "Fáceis, baratas e gostosas. Para todas as refeições do dia.", "1640773", "receitas")
PALETTE = dict(cafe="#d79a2b", lanche="#5f9a58", almoco="#c9604c", jantar="#3f6b57", ceia="#8a6fa8")
CAT_EMO = dict(cafe="☀️", lanche="🍎", almoco="🍽️", jantar="🌆", ceia="🌙")
idx = ""
for cat in ["cafe","lanche","almoco","jantar","ceia"]:
    lis = "".join(f'<li><div class="th" style="background-image:url({img(r["img"])})"></div><span class="tag">R{r["id"]:02d}</span>{e(r["nome"])}</li>' for r in RECIPES if r["cat"]==cat)
    idx += f'<div class="ridx"><h4>{CAT_EMO[cat]} {CAT_NAME[cat]}</h4><ul>{lis}</ul></div>'
page(f'<div class="inner"><div class="eyebrow">📖 Receitas</div><h2 class="h2">Todas as receitas</h2><div class="ridxgrid">{idx}</div></div>')

def recipe_card(r):
    ing = "".join(f"<li>{e(x)}</li>" for x in r["ing"])
    prep = "".join(f"<li><span>{i+1}</span><p>{e(x)}</p></li>" for i,x in enumerate(r["prep"]))
    return f"""
<div class="recipe">
  <div class="rimg" style="background-image:url({img(r['img'])})"><span class="rnum" style="background:{PALETTE[r['cat']]}">R{r['id']:02d}</span></div>
  <div class="rbody">
    <div class="rcat" style="color:{PALETTE[r['cat']]}">{CAT_EMO[r['cat']]} {CAT_NAME[r['cat']]}</div>
    <h3>{e(r['nome'])}</h3>
    <div class="rmeta"><span>⏱️ {r['tempo']}</span><span>🍽️ {r['porcoes']} porç.</span><span>🔥 {r['kcal']} kcal</span></div>
    <div class="rcols">
      <div><h5>🧺 Você vai precisar de</h5><ul class="ing">{ing}</ul></div>
      <div><h5>👩‍🍳 Como fazer</h5><ol class="steps2">{prep}</ol></div>
    </div>
    <div class="rtip">💡 <b>Dica:</b> {e(r['dica'])}</div>
  </div>
</div>"""
for i in range(0, 30, 2):
    page('<div class="inner rinner">' + recipe_card(RECIPES[i]) + recipe_card(RECIPES[i+1]) + '</div>')

# ================= TROCAS =================
trocas = [("🥖","Pão francês","Pão integral, crepioca ou cuscuz"),("🍚","Arroz branco","Arroz integral, quinoa ou batata-doce"),
 ("🍝","Macarrão comum","Macarrão integral ou espaguete de abobrinha"),("🍗","Frango","Peixe, ovos, carne magra ou tofu"),
 ("🥤","Refrigerante","Água com gás, limão e hortelã"),("🍫","Chocolate ao leite","2 quadradinhos de chocolate 70% ou o bolo de caneca R10"),
 ("🍿","Salgadinho","Grão-de-bico crocante R09 ou pipoca de panela"),("🥛","Creme de leite","Iogurte natural"),
 ("🍳","Fritura","Airfryer, forno ou frigideira antiaderente"),("🍬","Açúcar","Fruta madura, canela ou adoçante")]
rows = "".join(f'<div class="swap"><span class="se">{a}</span><s>{e(b)}</s><span class="sa">➜</span><b>{e(c)}</b></div>' for a,b,c in trocas)
page(f"""<div class="band" style="background-image:url({img('1640770')})"></div>
<div class="inner"><div class="eyebrow">🔄 Trocas de comida</div><h2 class="h2">Não tem ou não gosta? Troque!</h2>
<p class="lead sm">Use estas trocas para variar o cardápio sem sair da dieta.</p>
<div class="swaps">{rows}</div>
<div class="cols3 mt">
  <div class="box cream"><h4>🌱 Não come carne?</h4><p>Use ovo, tofu, grão-de-bico, lentilha e feijão.</p></div>
  <div class="box cream"><h4>🥛 Sem lactose?</h4><p>Use leite e iogurte sem lactose ou vegetais.</p></div>
  <div class="box cream"><h4>😋 Muita fome?</h4><p>Coma mais salada e legumes e beba um copo de água.</p></div>
</div></div>""", anchor="trocas")

# ================= NATAL =================
divider("🎄", "Ceia de Natal leve", "Aproveite a festa e acorde no dia 25 sem culpa.", "616354", "natal")
page(f"""<div class="inner"><div class="eyebrow">🎄 Noite de Natal</div><h2 class="h2">O plano para o dia 24</h2>
<div class="cols2">
  <div>
    <h3 class="h3 mt0">☀️ Durante o dia</h3>
    <ul class="check"><li>Coma todas as refeições normalmente. Não fique sem comer para "guardar espaço".</li><li>Faça uma caminhada de 30 minutos de manhã.</li><li>Beba 6 copos de água até as 6 da tarde.</li></ul>
    <h3 class="h3">🌙 Na ceia</h3>
    <ul class="check"><li>Comece pela salada.</li><li>Escolha <b>só 1</b>: arroz, farofa <i>ou</i> batata.</li><li>Prefira peru, chester ou o frango com ervas (R27), sem a pele.</li><li>Sobremesa: 1 pedaço pequeno do que você mais gosta.</li><li>Bebida alcoólica: no máximo 1 taça.</li></ul>
  </div>
  <div>
    <div class="photo-tall" style="background-image:url({img('616354')})"></div>
    <div class="box green mt"><h4>🍽️ O prato de Natal</h4><p>🥗 Metade: salada e legumes assados<br>🍗 Um quarto: frango, peru ou lombo<br>🍚 Um quarto: arroz ou batata<br>🍇 + 1 fruta (uva, pêssego ou cereja)</p></div>
  </div>
</div>
<div class="box red mt"><h4>🎁 E no dia 25?</h4><p>Volte para o plano no café da manhã. Um dia de festa não estraga 24 dias de esforço.</p></div>
</div>""")

page(f"""<div class="inner"><div class="eyebrow">🏆 Depois do Natal</div><h2 class="h2">O caminho até os 10 quilos</h2>
<p class="lead">O Natal é uma parada no caminho. Continue assim:</p>
<div class="road">
  <div><span>1</span><h4>Dezembro</h4><p>Este guia, dia a dia.</p><b>até −5 kg</b></div>
  <div><span>2</span><h4>Janeiro</h4><p>Repita o cardápio dos dias 1 a 21 e use as trocas.</p><b>−2 a −3 kg</b></div>
  <div><span>3</span><h4>Fev. e março</h4><p>Ande 10 mil passos e faça os exercícios na versão difícil.</p><b>−10 kg 🏆</b></div>
  <div><span>4</span><h4>Para sempre</h4><p>Coma um pouco mais de arroz/batata e mantenha os hábitos.</p><b>peso estável</b></div>
</div>
<h3 class="h3">🤔 A balança parou?</h3>
<ul class="check"><li>Confira se não está exagerando no azeite, nas castanhas e no arroz.</li><li>Troque o dia de Cardio por mais um Treino B.</li><li>Durma mais e beba mais água.</li><li>Meça a barriga com uma fita: às vezes você perde medida antes de perder peso.</li></ul>
</div>""", anchor="depois")

trs = "".join(f'<tr><td>{lab}</td><td></td><td></td><td></td><td class="face">😞 😐 🙂 😄</td></tr>' for lab in ["Começo · 1/12","Semana 1 · 8/12","Semana 2 · 15/12","Semana 3 · 22/12","Natal · 24/12","Fim de janeiro","Fim de fevereiro","Fim de março"])
habit = "".join(f'<th>{d}</th>' for d in range(1,25))
hrows = "".join(f'<tr><td>{h}</td>' + "<td></td>"*24 + "</tr>" for h in ["💧 8 copos","🏃 Treino","🍽️ Cardápio","🚫 Sem doce","😴 Dormi bem","👟 8 mil passos"])
page(f"""<div class="inner"><div class="eyebrow">📈 Acompanhamento</div><h2 class="h2">Meu progresso</h2>
<p class="lead sm">Pese-se uma vez por semana, de manhã, antes de comer. Anote aqui:</p>
<table class="track"><tr><th>Dia</th><th>Peso (kg)</th><th>Barriga (cm)</th><th>Quadril (cm)</th><th>Como me sinto</th></tr>{trs}</table>
<h3 class="h3">✅ Marque um X em cada dia que cumprir</h3>
<table class="habit"><tr><th></th>{habit}</tr>{hrows}</table>
<div class="cols2 mt">
<div class="box cream"><h4>🎯 Minha meta</h4><p class="lines">Peso hoje: ________ kg &nbsp;&nbsp; Meta: ________ kg<br>Eu quero emagrecer porque: _______________________<br>________________________________________________</p></div>
<div class="box green"><h4>📸 Tire uma foto hoje</h4><p>De frente e de lado, com a mesma roupa. Tire outra no Natal. A diferença na foto anima muito!</p></div>
</div></div>""", anchor="progresso")

page(f"""<div class="cover back" style="background-image:url({img('1640775')})"><div class="cover-shade"></div>
<div class="back-text">{STAR}<h2>O melhor presente de Natal<br>é cuidar de você.</h2><p>Um dia de cada vez. Uma refeição de cada vez.<br>Boas festas e bons resultados!</p>
<small>Este guia é educativo e não substitui médico, nutricionista ou profissional de educação física. Resultados variam de pessoa para pessoa.<br>Fotos: Pexels (licença livre). Vídeos: canais públicos do YouTube.</small></div></div>""", "p-cover", footer=False)

# ================= TOC + HTML =================
anchors = {a: n for n,(b,c,f,a) in enumerate(pages, start=1) if a}
toc_items = [("👋","Como usar este guia","como"),("🎯","Como você vai perder os 10 quilos","meta"),("⭐","As 10 regras de ouro","regras"),
 ("🚦","O semáforo da comida","semaforo"),("🍽️","Como montar o prato e beber água","prato"),("🛒","Lista de compras","compras"),
 ("📅","Cardápio dia a dia (1 a 24 de dezembro)","cardapio"),("🏃","Calendário de treinos","calendario"),("🏋️","Exercícios com desenho e vídeo","exercicios"),
 ("🥗","30 receitas","receitas"),("🔄","Trocas de comida","trocas"),("🎄","Ceia de Natal leve","natal"),("🏆","Depois do Natal: até os 10 kg","depois"),("📈","Meu progresso","progresso")]
toc = "".join(f'<a class="toci" href="#p{anchors[k]}"><span class="te">{em}</span><span class="tt">{t}</span><span class="dots"></span><b>{anchors[k]}</b></a>' for em,t,k in toc_items)
toc_html = f'<div class="inner"><div class="eyebrow">📚 Sumário</div><h2 class="h2">O que tem aqui dentro</h2><div class="toc">{toc}</div></div>'

body = ""
for n,(b,cls,foot,a) in enumerate(pages, start=1):
    if b == "__TOC__": b = toc_html
    f = f'<div class="pfoot"><span>Guia para perder 10 quilos · Edição de Natal</span><span>{n}</span></div>' if foot else ""
    body += f'<section class="page {cls}" id="p{n}">{b}{f}</section>\n'

css = open(os.path.join(HERE, "style.css"), encoding="utf-8").read()
out = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Guia para perder 10 quilos</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{body}</body></html>"""
open(os.path.join(HERE, "guia.html"), "w", encoding="utf-8").write(out)
print("pages:", len(pages))
