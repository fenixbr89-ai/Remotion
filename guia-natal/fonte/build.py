# -*- coding: utf-8 -*-
import datetime, html, os
from data import RECIPES, CAT_NAME, EXERCICIOS, TREINOS

HERE = os.path.dirname(os.path.abspath(__file__))
R = {r["id"]: r for r in RECIPES}
e = html.escape
def img(i): return f"img/{i}.jpg"

pages = []
def page(body, cls="", footer=True):
    pages.append((body, cls, footer))

STAR = '<svg class="star" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2H22l-6 4.6 2.3 7.2L12 16.6 5.7 21l2.3-7.2-6-4.6h7.6z"/></svg>'

# ============ CAPA ============
page(f"""
<div class="cover" style="background-image:url({img('1640772')})">
  <div class="cover-shade"></div>
  <div class="cover-top">{STAR}<span>EDIÇÃO DE NATAL 2026</span></div>
  <div class="cover-main">
    <div class="cover-kicker">Guia completo de emagrecimento</div>
    <h1>Rumo aos<br><span>−10 kg</span></h1>
    <p class="cover-sub">Cardápio dia a dia, 30 receitas, treinos em casa<br>e um plano para chegar ao Natal mais leve.</p>
    <div class="cover-pills"><span>24 dias de plano</span><span>6 refeições por dia</span><span>30 receitas</span><span>Treinos com variações</span></div>
  </div>
  <div class="cover-foot">1 a 24 de dezembro · Fase Natal &nbsp;+&nbsp; Plano de continuação</div>
</div>""", "p-cover", footer=False)

# ============ SUMÁRIO ============
page("""
<div class="inner">
<div class="eyebrow">Sumário</div>
<h2 class="h2">O que tem neste guia</h2>
<div class="toc">
  <div><b>01</b><span>Antes de começar</span><em>Metas reais, segurança e como usar o guia</em></div>
  <div><b>02</b><span>As 10 regras de ouro</span><em>Os hábitos que fazem a balança andar</em></div>
  <div><b>03</b><span>Montando o prato</span><em>Porções, horários e hidratação</em></div>
  <div><b>04</b><span>Lista de compras</span><em>Tudo o que você precisa para começar</em></div>
  <div><b>05</b><span>Cardápio de 24 dias</span><em>Café da manhã, lanche, almoço, café da tarde, jantar e ceia</em></div>
  <div><b>06</b><span>Treinos em casa</span><em>Calendário diário + biblioteca de exercícios com variações</em></div>
  <div><b>07</b><span>30 receitas</span><em>Passo a passo, tempo, porções e calorias</em></div>
  <div><b>08</b><span>Trocas inteligentes</span><em>Variações de comida para nunca enjoar</em></div>
  <div><b>09</b><span>Ceia de Natal leve</span><em>Como aproveitar sem perder o progresso</em></div>
  <div><b>10</b><span>Depois do Natal</span><em>Plano de continuação até os −10 kg + acompanhamento</em></div>
</div>
</div>""")

# ============ ANTES DE COMEÇAR ============
page(f"""
<div class="band" style="background-image:url({img('1099680')})"></div>
<div class="inner">
<div class="eyebrow">01 · Antes de começar</div>
<h2 class="h2">A meta é −10 kg. O caminho começa agora.</h2>
<p class="lead">Este guia foi pensado para quem quer chegar ao Natal mais leve, com mais disposição e já bem adiantado na meta de perder 10 quilos — sem passar fome e sem fórmulas milagrosas.</p>
<div class="cols2">
  <div class="box green">
    <h4>O que esperar de verdade</h4>
    <p>A perda de peso saudável e sustentável fica entre <b>0,5 e 1 kg por semana</b>. Nas primeiras semanas a balança costuma cair mais rápido, porque o corpo também elimina líquido retido.</p>
    <p>Em 24 dias seguindo o plano, é realista perder <b>de 3 a 5 kg</b> e reduzir medidas visivelmente. Os <b>10 kg completos</b> costumam levar de <b>10 a 14 semanas</b> — por isso o guia inclui um <b>plano de continuação</b> depois do Natal.</p>
  </div>
  <div class="box red">
    <h4>Segurança em primeiro lugar</h4>
    <ul>
      <li>Converse com um médico ou nutricionista antes de começar, principalmente se tiver diabetes, pressão alta, problemas cardíacos, renais ou usar medicamentos.</li>
      <li>Não indicado para gestantes, lactantes e menores de 18 anos.</li>
      <li>Sentiu tontura, dor no peito ou falta de ar fora do normal? Pare e procure atendimento.</li>
      <li>Este material é educativo e não substitui acompanhamento profissional.</li>
    </ul>
  </div>
</div>
<h3 class="h3">Como usar o guia</h3>
<div class="steps">
  <div><b>1</b><p><strong>Registre o ponto de partida:</strong> peso, cintura, quadril e uma foto (página de acompanhamento no final).</p></div>
  <div><b>2</b><p><strong>Siga o cardápio do dia</strong> — cada refeição indica o número da receita (ex.: <span class="tag">R13</span>).</p></div>
  <div><b>3</b><p><strong>Faça o treino do dia</strong> no nível certo para você: fácil, padrão ou avançado.</p></div>
  <div><b>4</b><p><strong>Use as trocas</strong> quando não tiver um ingrediente ou quiser variar.</p></div>
</div>
</div>""")

# ============ REGRAS DE OURO ============
regras = [
 ("Déficit calórico gentil", "O cardápio fica em torno de 1.400–1.600 kcal/dia. Homens e pessoas muito ativas podem aumentar 1 porção de carboidrato no almoço e no café."),
 ("Proteína em toda refeição", "Ovos, frango, peixe, iogurte, feijões. Proteína dá saciedade e protege a massa muscular."),
 ("Metade do prato é verde", "Folhas e legumes à vontade no almoço e no jantar. Volume e fibra com poucas calorias."),
 ("2 a 3 litros de água", "Um copo ao acordar e um antes de cada refeição. Chás sem açúcar contam."),
 ("Corte o açúcar líquido", "Refrigerante, suco de caixinha e álcool são os maiores sabotadores. Prefira água com gás e limão."),
 ("Durma 7 a 8 horas", "Dormir mal aumenta a fome e a vontade de doce no dia seguinte."),
 ("Mexa-se todos os dias", "Treino planejado + meta de 8.000 passos. O descanso também é ativo."),
 ("Planeje e cozinhe em lote", "Domingo é dia de preparar marmitas, picar legumes e cozinhar proteínas."),
 ("Coma devagar", "20 minutos por refeição, talheres no prato entre as garfadas, sem telas."),
 ("Constância > perfeição", "Escorregou? A próxima refeição já é uma nova chance. Nada de compensar com jejum."),
]
items = "".join(f'<div class="rule"><b>{i+1:02d}</b><div><h4>{e(t)}</h4><p>{e(d)}</p></div></div>' for i,(t,d) in enumerate(regras))
page(f"""
<div class="inner">
<div class="eyebrow">02 · Fundamentos</div>
<h2 class="h2">As 10 regras de ouro</h2>
<p class="lead">Antes das receitas e dos treinos, estes são os hábitos que realmente movem a balança.</p>
<div class="rules">{items}</div>
</div>""")

# ============ MONTANDO O PRATO ============
page(f"""
<div class="inner">
<div class="eyebrow">03 · Na prática</div>
<h2 class="h2">Montando o prato ideal</h2>
<div class="plate-wrap">
  <svg viewBox="0 0 200 200" class="plate">
    <circle cx="100" cy="100" r="96" fill="#fff" stroke="#e4ddd0" stroke-width="4"/>
    <path d="M100 100 L100 12 A88 88 0 0 1 100 188 Z" fill="#7aa874"/>
    <path d="M100 100 L100 188 A88 88 0 0 1 12 100 Z" fill="#e7b75f"/>
    <path d="M100 100 L12 100 A88 88 0 0 1 100 12 Z" fill="#c9604c"/>
    <text x="140" y="104" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">LEGUMES</text>
    <text x="140" y="118" text-anchor="middle" fill="#fff" font-size="9">e folhas · 1/2</text>
    <text x="60" y="66" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">PROTEÍNA</text>
    <text x="60" y="79" text-anchor="middle" fill="#fff" font-size="9">1/4</text>
    <text x="60" y="140" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">CARBO</text>
    <text x="60" y="153" text-anchor="middle" fill="#fff" font-size="9">integral · 1/4</text>
  </svg>
  <div>
    <h4 class="mt0">Medidas caseiras de referência</h4>
    <table class="tbl">
      <tr><th>Alimento</th><th>Porção</th></tr>
      <tr><td>Arroz integral / quinoa</td><td>3 a 4 colheres de sopa</td></tr>
      <tr><td>Feijão / lentilha</td><td>1 concha média</td></tr>
      <tr><td>Frango, peixe, carne magra</td><td>1 palma da mão (100–150 g)</td></tr>
      <tr><td>Batata-doce / mandioca</td><td>1 unidade pequena (100 g)</td></tr>
      <tr><td>Azeite</td><td>1 colher de chá por refeição</td></tr>
      <tr><td>Frutas</td><td>2 a 3 porções por dia</td></tr>
      <tr><td>Castanhas</td><td>até 5 unidades / dia</td></tr>
    </table>
  </div>
</div>
<h3 class="h3">Horários sugeridos</h3>
<div class="timeline">
  <div><b>07:00</b><span>Café da manhã</span></div>
  <div><b>10:00</b><span>Lanche da manhã</span></div>
  <div><b>12:30</b><span>Almoço</span></div>
  <div><b>16:00</b><span>Café da tarde</span></div>
  <div><b>19:30</b><span>Jantar</span></div>
  <div><b>21:30</b><span>Ceia</span></div>
</div>
<div class="cols2 mt">
  <div class="box cream"><h4>Liberados à vontade</h4><p>Folhas verdes, pepino, tomate, abobrinha, chuchu, brócolis, couve-flor, chás sem açúcar, café sem açúcar, temperos naturais, limão, água com gás.</p></div>
  <div class="box cream"><h4>Evitar nestes 24 dias</h4><p>Refrigerantes e sucos industrializados, doces, frituras, embutidos, bebidas alcoólicas, pães brancos, biscoitos recheados, fast-food e molhos prontos.</p></div>
</div>
</div>""")

# ============ LISTA DE COMPRAS ============
compras = {
 "Proteínas": ["Peito de frango (2 kg)", "Patinho moído (1 kg)", "Filé de tilápia ou merluza", "Ovos (2 dúzias)", "Atum e sardinha em água", "Iogurte natural desnatado", "Queijo branco / minas / ricota", "Leite desnatado ou vegetal"],
 "Hortifrúti": ["Folhas: alface, rúcula, couve, espinafre", "Tomate, pepino, cebola, alho", "Abobrinha, chuchu, cenoura, brócolis", "Couve-flor e abóbora cabotiá", "Batata-doce", "Banana, maçã, laranja, mamão", "Morango, kiwi, abacaxi, limão", "Abacate, gengibre, ervas frescas"],
 "Grãos e despensa": ["Arroz integral e quinoa", "Feijão, grão-de-bico, lentilha", "Aveia em flocos e farelo", "Goma de tapioca", "Pão e tortilha integrais", "Macarrão integral", "Chia, castanhas, amêndoas", "Cacau 100%, canela, cúrcuma"],
 "Temperos e extras": ["Azeite extravirgem", "Páprica, cominho, orégano", "Alecrim, tomilho, louro", "Mostarda e vinagre", "Molho de tomate caseiro / passata", "Chás: camomila, cidreira, verde", "Adoçante culinário (opcional)", "Potes para marmita"],
}
cols = "".join(f'<div class="shop"><h4>{k}</h4><ul>' + "".join(f'<li><i></i>{e(x)}</li>' for x in v) + '</ul></div>' for k,v in compras.items())
page(f"""
<div class="band" style="background-image:url({img('1435904')})"></div>
<div class="inner">
<div class="eyebrow">04 · Organização</div>
<h2 class="h2">Lista de compras da semana</h2>
<p class="lead">Compre para 7 dias e repita a cada semana. Quantidades pensadas para 1 pessoa com preparo em lote.</p>
<div class="shopgrid">{cols}</div>
<div class="box green mt"><h4>Domingo de preparo (1h30)</h4><p>Cozinhe 1 kg de frango e desfie metade · prepare arroz integral e feijão para 4 dias · asse uma assadeira de legumes · lave e seque folhas · cozinhe 6 ovos · deixe frutas picadas em potes. Assim a semana flui sem desculpas.</p></div>
</div>""")

# ============ DIVISOR: CARDÁPIO ============
def divider(num, title, sub, image):
    page(f"""<div class="divider" style="background-image:url({img(image)})"><div class="div-shade"></div>
<div class="div-text"><div class="div-num">{num}</div><h2>{title}</h2><p>{sub}</p></div></div>""", "p-full", footer=False)

divider("05", "Cardápio de 24 dias", "Seis refeições por dia, do café da manhã à ceia, de 1 a 24 de dezembro.", "793765")

# ============ PLANO DIÁRIO ============
WD = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"]
MES = "dez"
lanche_m = [("r",7), ("t","1 fruta + 5 castanhas"), ("r",8), ("r",11), ("t","1 iogurte natural + 1 col. de aveia"), ("r",7), ("t","1 fatia de mamão com chia")]
cafe_t = [("r",9), ("t","1 fatia de pão integral com queijo branco + café"), ("r",12), ("r",10), ("t","1 ovo cozido + 1 fruta"), ("r",11), ("t","Crepioca simples (1 ovo + 1 col. tapioca)")]
WK_PATTERN = {0:"A", 1:"B", 2:"C", 3:"D", 4:"A", 5:"B", 6:"E"}

def meal(kind_val):
    k, v = kind_val
    if k == "r":
        r = R[v]
        return f'<span class="tag">R{v:02d}</span> {e(r["nome"])}'
    return e(v)

def rounds(d):
    if d <= 7: return 3, "Fácil ou padrão"
    if d <= 14: return 4, "Padrão"
    if d <= 21: return 4, "Padrão ou avançado"
    return 5, "Avançado (se estiver bem)"

days = []
start = datetime.date(2026, 12, 1)
for d in range(1, 25):
    dt = start + datetime.timedelta(days=d-1)
    wd = dt.weekday()
    tk = WK_PATTERN[wd]
    if d == 24: tk = "E"
    cafe = ("r", 1 + (d-1) % 6)
    alm = ("r", 13 + ((d-1)*3) % 8)
    jan = ("r", 21 + ((d-1)*5) % 6)
    ceia = ("r", 28 + (d-1) % 3)
    lm = lanche_m[(d-1) % 7]
    ct = cafe_t[(d+2) % 7]
    meals = [("07:00","Café da manhã", meal(cafe)), ("10:00","Lanche da manhã", meal(lm)),
             ("12:30","Almoço", meal(alm) + " + salada verde à vontade"), ("16:00","Café da tarde", meal(ct)),
             ("19:30","Jantar", meal(jan)), ("21:30","Ceia", meal(ceia))]
    if d == 24:
        meals[4] = ("20:00", "Ceia de Natal", '<span class="tag">R27</span> Frango assado com ervas + salada + legumes assados (ver página da Ceia leve)')
        meals[5] = ("—", "Ceia", "Sobremesa: 1 fatia fina de panetone <b>ou</b> salada de frutas <span class=\"tag\">R08</span>")
    t = TREINOS[tk]
    n, lvl = rounds(d)
    if tk in "ABC":
        treino_txt = f'<b>{e(t["nome"])}</b> · {n} voltas · nível: {lvl}'
    else:
        treino_txt = f'<b>{e(t["nome"])}</b> · ' + " + ".join(f"{e(a)} {e(b)}" for a,b in t["ex"])
    if d == 24:
        treino_txt = "<b>Descanso ativo</b> · caminhada leve de 30 min pela manhã + alongamento"
    days.append(dict(d=d, dt=dt, wd=WD[wd], meals=meals, treino=treino_txt, tk=tk))

for i in range(0, 24, 2):
    cards = ""
    for day in days[i:i+2]:
        rows = "".join(f'<tr><td class="hr">{h}</td><td class="ml">{m}</td><td>{x}</td></tr>' for h,m,x in day["meals"])
        cards += f"""
<div class="day">
  <div class="day-h"><div class="day-n">DIA<b>{day['d']:02d}</b></div><div><div class="day-w">{day['wd']}</div><div class="day-dt">{day['dt'].day} de dezembro</div></div>
  <div class="checks"><span>Água</span>{''.join('<i></i>' for _ in range(8))}</div></div>
  <table class="menu">{rows}</table>
  <div class="day-t"><span class="tk tk{day['tk']}bg">{ {'A':'A','B':'B','C':'C','D':'♥','E':'☾'}[day['tk']] }</span><div>{day['treino']}</div></div>
</div>"""
    week = (i // 7) + 1
    page(f'<div class="inner"><div class="eyebrow">05 · Cardápio · Semana {min(4,(days[i]["d"]-1)//7+1)}</div>{cards}</div>')

# ============ DIVISOR TREINO ============
divider("06", "Treinos em casa", "30 a 40 minutos por dia, sem equipamento. Três níveis para cada exercício.", "2294361")

# Calendário de treinos
cal = ""
for day in days:
    t = TREINOS[day["tk"]]
    lab = {"A":"A","B":"B","C":"C","D":"Cardio","E":"Descanso"}[day["tk"]]
    cal += f'<div class="cal tk{day["tk"]}bg"><b>{day["d"]:02d}</b><span>{day["wd"][:3]}</span><em>{lab}</em></div>'
tcards = ""
for k in "ABCDE":
    t = TREINOS[k]
    rows = "".join(f"<li><span>{e(a)}</span><b>{e(b)}</b></li>" for a,b in t["ex"])
    tcards += f'<div class="tcard tk{k}bd"><h4>{e(t["nome"])}</h4><p class="muted">{e(t["foco"])}</p><ul>{rows}</ul></div>'
page(f"""
<div class="inner">
<div class="eyebrow">06 · Treinos</div>
<h2 class="h2">Calendário de treinos · 1 a 24 de dezembro</h2>
<div class="calgrid">{cal}</div>
<div class="box cream mt"><h4>Como fazer os circuitos A, B e C</h4>
<p><b>Aquecimento (5 min):</b> marcha no lugar, giros de braço e quadril, 10 agachamentos leves. &nbsp;<b>Circuito:</b> faça os exercícios em sequência, descanse 60–90 s e repita o número de voltas do dia (semana 1: 3 voltas · semanas 2–3: 4 voltas · últimos dias: 5 voltas). No Treino B, trabalhe pelo tempo indicado e descanse 20 s entre exercícios. &nbsp;<b>Volta à calma (5 min):</b> alongamento.</p></div>
<div class="tgrid">{tcards}</div>
</div>""")

# Biblioteca de exercícios
rows = "".join(f'<tr><td><b>{e(n)}</b><p>{e(c)}</p></td><td class="lv1">{e(f)}</td><td class="lv3">{e(a)}</td></tr>' for n,c,f,a in EXERCICIOS)
page(f"""
<div class="inner">
<div class="eyebrow">06 · Biblioteca de exercícios</div>
<h2 class="h2">Exercícios e variações</h2>
<p class="lead sm">Comece pela variação fácil e só avance quando conseguir fazer todas as repetições com boa postura.</p>
<table class="ex"><tr><th>Exercício padrão</th><th>Variação fácil</th><th>Variação avançada</th></tr>{rows}</table>
</div>""")

page(f"""
<div class="inner">
<div class="eyebrow">06 · Variações de treino</div>
<h2 class="h2">Troque o treino sem perder o resultado</h2>
<p class="lead">Não pode fazer o treino do dia? Escolha uma alternativa de gasto parecido.</p>
<div class="photo-row">
  <div style="background-image:url({img('3768916')})"><span>Bicicleta / esteira</span></div>
  <div style="background-image:url({img('3823039')})"><span>Yoga e mobilidade</span></div>
  <div style="background-image:url({img('1552242')})"><span>Funcional / HIIT</span></div>
  <div style="background-image:url({img('4162449')})"><span>Boxe / luta</span></div>
</div>
<table class="tbl wide">
<tr><th>Em vez de…</th><th>Faça…</th><th>Duração</th></tr>
<tr><td>Treino A ou C (força)</td><td>Musculação na academia: 6 exercícios de corpo todo, 3×12</td><td>45 min</td></tr>
<tr><td>Treino B (HIIT)</td><td>Bike ou esteira: 30 s forte / 60 s leve, 10 vezes</td><td>20–25 min</td></tr>
<tr><td>Treino B (HIIT)</td><td>Pular corda: 1 min / 30 s descanso, 10 séries</td><td>15–20 min</td></tr>
<tr><td>Cardio moderado</td><td>Dança, natação, bike na rua ou escada</td><td>40 min</td></tr>
<tr><td>Cardio moderado</td><td>Caminhada em subida ou esteira inclinada</td><td>35 min</td></tr>
<tr><td>Descanso ativo</td><td>Yoga, pilates ou alongamento guiado</td><td>20–30 min</td></tr>
</table>
<div class="cols2 mt">
<div class="box green"><h4>Meta diária de passos</h4><p>Além do treino, busque <b>8.000 passos</b> (semana 1) e <b>10.000 passos</b> (a partir da semana 2). Estacione mais longe, use escadas, caminhe ao telefone.</p></div>
<div class="box red"><h4>Escute o corpo</h4><p>Dor articular aguda não é normal. Reduza a intensidade, escolha a variação fácil e, se persistir, procure um profissional.</p></div>
</div>
</div>""")

# ============ DIVISOR RECEITAS ============
divider("07", "30 receitas", "Simples, baratas e saborosas — para todas as refeições do dia.", "1640773")

# índice de receitas
idx = ""
for cat in ["cafe","lanche","almoco","jantar","ceia"]:
    lis = "".join(f'<li><span class="tag">R{r["id"]:02d}</span>{e(r["nome"])}<em>{r["kcal"]} kcal</em></li>' for r in RECIPES if r["cat"]==cat)
    idx += f'<div class="ridx"><h4>{CAT_NAME[cat]}</h4><ul>{lis}</ul></div>'
page(f'<div class="inner"><div class="eyebrow">07 · Receitas</div><h2 class="h2">Índice de receitas</h2><p class="lead sm">Calorias aproximadas por porção. Os valores podem variar conforme marcas e medidas.</p><div class="ridxgrid">{idx}</div></div>')

PALETTE = dict(cafe="#e7b75f", lanche="#7aa874", almoco="#c9604c", jantar="#3f6b57", ceia="#8a6fa8")
def recipe_card(r):
    if r["img"]:
        vis = f'<div class="rimg" style="background-image:url({img(r["img"])})"></div>'
    else:
        vis = f'<div class="rimg ph" style="background:{PALETTE[r["cat"]]}"><b>R{r["id"]:02d}</b><span>{CAT_NAME[r["cat"]]}</span></div>'
    ing = "".join(f"<li>{e(x)}</li>" for x in r["ing"])
    prep = "".join(f"<li>{e(x)}</li>" for x in r["prep"])
    return f"""
<div class="recipe">
  {vis}
  <div class="rbody">
    <div class="rcat" style="color:{PALETTE[r['cat']]}">R{r['id']:02d} · {CAT_NAME[r['cat']]}</div>
    <h3>{e(r['nome'])}</h3>
    <div class="rmeta"><span>⏱ {r['tempo']}</span><span>🍽 {r['porcoes']} porç.</span><span>🔥 {r['kcal']} kcal/porção</span></div>
    <div class="rcols">
      <div><h5>Ingredientes</h5><ul>{ing}</ul></div>
      <div><h5>Modo de preparo</h5><ol>{prep}</ol></div>
    </div>
    <div class="rtip"><b>Variação:</b> {e(r['dica'])}</div>
  </div>
</div>"""

for i in range(0, 30, 2):
    page('<div class="inner rinner">' + recipe_card(RECIPES[i]) + recipe_card(RECIPES[i+1]) + '</div>')

# ============ TROCAS ============
trocas = [
 ("Pão francês", "Pão integral, crepioca, tapioca pequena (2 col.), cuscuz (4 col.)"),
 ("Arroz branco", "Arroz integral, quinoa, batata-doce, mandioca cozida, couve-flor \"arroz\""),
 ("Macarrão comum", "Macarrão integral, espaguete de abobrinha, macarrão de feijão"),
 ("Frango", "Peixe, ovos, patinho, lombo suíno magro, tofu, carne de soja"),
 ("Carne vermelha gorda", "Patinho, músculo, coxão mole, alcatra sem gordura"),
 ("Iogurte adoçado", "Iogurte natural + fruta picada + canela"),
 ("Refrigerante", "Água com gás, limão e hortelã; chá gelado sem açúcar"),
 ("Chocolate ao leite", "2 quadradinhos de chocolate 70% ou bolo de caneca (R10)"),
 ("Salgadinho", "Grão-de-bico crocante (R09), pipoca de panela sem manteiga (2 xíc.)"),
 ("Creme de leite", "Iogurte natural ou ricota batida"),
 ("Óleo para fritar", "Airfryer, forno ou frigideira antiaderente + 1 col. chá de azeite"),
 ("Açúcar", "Frutas maduras, canela, baunilha, adoçante culinário"),
]
rows = "".join(f'<tr><td><s>{e(a)}</s></td><td class="arrow">→</td><td>{e(b)}</td></tr>' for a,b in trocas)
page(f"""
<div class="band" style="background-image:url({img('1640770')})"></div>
<div class="inner">
<div class="eyebrow">08 · Variações de comida</div>
<h2 class="h2">Trocas inteligentes</h2>
<p class="lead sm">Use esta tabela para variar o cardápio, adaptar ao que você tem em casa ou ao seu paladar.</p>
<table class="tbl wide swap"><tr><th>Troque…</th><th></th><th>Por…</th></tr>{rows}</table>
<div class="cols3 mt">
  <div class="box cream"><h4>Vegetariano</h4><p>Troque carnes por ovos, tofu, grão-de-bico, lentilha e feijões. Mantenha 1 fonte de proteína por refeição.</p></div>
  <div class="box cream"><h4>Sem lactose</h4><p>Use leite e iogurte vegetais sem açúcar e queijos zero lactose.</p></div>
  <div class="box cream"><h4>Mais fome?</h4><p>Aumente legumes e proteína, nunca o carboidrato do jantar. Beba água antes de comer.</p></div>
</div>
</div>""")

# ============ CEIA DE NATAL ============
divider("09", "Ceia de Natal leve", "Comemore, aproveite a família e acorde no dia 25 sem culpa.", "1132047")
page(f"""
<div class="inner">
<div class="eyebrow">09 · Natal</div>
<h2 class="h2">Estratégia para a noite de 24</h2>
<div class="cols2">
  <div>
    <h3 class="h3 mt0">Durante o dia</h3>
    <ul class="check">
      <li>Não pule refeições para \"guardar espaço\" — isso leva ao exagero.</li>
      <li>Faça o descanso ativo pela manhã (caminhada de 30 min).</li>
      <li>Beba 2 litros de água até as 18h.</li>
      <li>Coma o café da tarde normalmente, com proteína.</li>
    </ul>
    <h3 class="h3">Na ceia</h3>
    <ul class="check">
      <li>Comece pelo prato de saladas e legumes.</li>
      <li>Escolha <b>1</b> carboidrato (arroz, farofa <i>ou</i> batata) — não todos.</li>
      <li>Prefira peru, chester, lombo ou o frango com ervas (R27), sem pele.</li>
      <li>Sobremesa: 1 porção pequena do que você mais gosta, comida devagar.</li>
      <li>Álcool: no máximo 1 a 2 taças, intercaladas com água.</li>
    </ul>
  </div>
  <div>
    <div class="photo-tall" style="background-image:url({img('616354')})"></div>
    <div class="box green mt"><h4>Prato de Natal equilibrado</h4>
      <p>½ prato: salpicão leve (com iogurte), salada verde, legumes assados<br>¼ prato: frango com ervas, peru ou lombo<br>¼ prato: arroz com lentilha ou batata assada<br>+ 1 fruta da época (uva, pêssego, cereja)</p></div>
  </div>
</div>
<div class="box red mt"><h4>E no dia 25?</h4><p>Volte ao plano no café da manhã. Um dia de festa não apaga 24 dias de esforço — o que conta é o que você faz na maior parte do tempo.</p></div>
</div>""")

# ============ CONTINUAÇÃO ============
page(f"""
<div class="inner">
<div class="eyebrow">10 · Depois do Natal</div>
<h2 class="h2">Plano de continuação até os −10 kg</h2>
<p class="lead">O Natal é um marco, não a linha de chegada. Repita o ciclo de 3 semanas abaixo até alcançar sua meta.</p>
<div class="phases">
  <div><b>Fase 1</b><h4>1 a 24 de dezembro</h4><p>Este guia. Expectativa: <strong>−3 a −5 kg</strong> e menos inchaço.</p></div>
  <div><b>Fase 2</b><h4>26 dez a 31 jan</h4><p>Repita o cardápio dos dias 1 a 21 usando as trocas. Treino no nível padrão/avançado. Expectativa: <strong>−2 a −4 kg</strong>.</p></div>
  <div><b>Fase 3</b><h4>Fevereiro e março</h4><p>Mantenha o plano, aumente passos para 10–12 mil e adicione carga nos treinos. Meta: completar os <strong>−10 kg</strong>.</p></div>
  <div><b>Fase 4</b><h4>Manutenção</h4><p>Aumente 1 porção de carboidrato por dia e mantenha os hábitos. O peso estabiliza e fica.</p></div>
</div>
<h3 class="h3">Platô? Quando a balança parar por 2 semanas</h3>
<ul class="check">
  <li>Reveja porções de azeite, castanhas e carboidratos — é aí que as calorias escondidas aparecem.</li>
  <li>Troque o Treino D por mais um Treino B (HIIT).</li>
  <li>Confira o sono e a água; retenção engana a balança.</li>
  <li>Meça a cintura: muitas vezes você perde medidas mesmo sem mudar o peso.</li>
</ul>
</div>""")

# ============ ACOMPANHAMENTO ============
trs = "".join(f'<tr><td>{lab}</td><td></td><td></td><td></td><td></td><td></td></tr>' for lab in ["Início · 1/12","Semana 1 · 8/12","Semana 2 · 15/12","Semana 3 · 22/12","Natal · 24/12","Fim de janeiro","Fim de fevereiro","Fim de março"])
habit = "".join(f'<th>{d}</th>' for d in range(1,25))
hrows = "".join(f'<tr><td>{h}</td>' + "<td></td>"*24 + "</tr>" for h in ["Água 2–3 L","Treino feito","6 refeições","Sem açúcar","Sono 7 h+","8 mil passos"])
page(f"""
<div class="inner">
<div class="eyebrow">Acompanhamento</div>
<h2 class="h2">Meu progresso</h2>
<table class="track"><tr><th>Data</th><th>Peso (kg)</th><th>Cintura</th><th>Quadril</th><th>Braço</th><th>Como me sinto</th></tr>{trs}</table>
<h3 class="h3">Checklist de hábitos · dezembro</h3>
<table class="habit"><tr><th></th>{habit}</tr>{hrows}</table>
<div class="cols2 mt">
<div class="box cream"><h4>Minha meta</h4><p class="lines">Peso inicial: ________ kg &nbsp;&nbsp; Meta: ________ kg<br>Por que eu quero isso: ______________________________<br>________________________________________________</p></div>
<div class="box green"><h4>Dica de medição</h4><p>Pese-se 1 vez por semana, sempre no mesmo dia, ao acordar, depois de ir ao banheiro e antes de comer. Oscilações diárias são normais.</p></div>
</div>
</div>""")

# ============ CONTRACAPA ============
page(f"""
<div class="cover back" style="background-image:url({img('1640775')})">
  <div class="cover-shade"></div>
  <div class="back-text">{STAR}
    <h2>O melhor presente de Natal<br>é cuidar de você.</h2>
    <p>Um dia de cada vez. Uma refeição de cada vez.<br>Boas festas e bons resultados!</p>
    <small>Este guia tem caráter educativo e não substitui a orientação de médico, nutricionista ou profissional de educação física.<br>Fotos: Pexels (licença livre).</small>
  </div>
</div>""", "p-cover", footer=False)

# ============ HTML ============
body = ""
for n,(b,cls,foot) in enumerate(pages, start=1):
    f = f'<div class="pfoot"><span>Rumo aos −10 kg · Guia de Natal</span><span>{n:02d}</span></div>' if foot else ""
    body += f'<section class="page {cls}">{b}{f}</section>\n'

css = open(os.path.join(HERE, "style.css"), encoding="utf-8").read()
out = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Rumo aos -10 kg</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{body}</body></html>"""
open(os.path.join(HERE, "guia.html"), "w", encoding="utf-8").write(out)
print("pages:", len(pages))
