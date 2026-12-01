# -*- coding: utf-8 -*-
import datetime, html, os, io
import segno
from data import RECIPES, CAT_NAME
from exercicios import EX, VIDEOS_TREINO, figure

HERE = os.path.dirname(os.path.abspath(__file__))
R = {r["id"]: r for r in RECIPES}
e = html.escape
def img(i): return f"img/{i}.jpg"

def qr(url):
    q = segno.make(url, error="m")
    b = io.BytesIO(); q.save(b, kind="svg", scale=4, border=1, dark="#1f4d3a", xmldecl=False, svgns=True)
    return f'<a href="{url}" class="qr">{b.getvalue().decode()}</a>'

pages = []
def page(body, cls="", footer=True, anchor=None):
    pages.append([body, cls, footer, anchor])
def nextpage(): return len(pages) + 1

STAR = '<svg class="star" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2H22l-6 4.6 2.3 7.2L12 16.6 5.7 21l2.3-7.2-6-4.6h7.6z"/></svg>'
def num(n, cls=""): return f'<span class="num {cls}">{n}</span>'

TREINOS = {
  "A": dict(nome="Treino A", sub="Força no corpo todo",
            ex=[("Agachamento","15 vezes"),("Flexão de braço","10 vezes"),("Afundo","10 vezes cada perna"),
                ("Remada com mochila","12 vezes"),("Prancha","30 segundos"),("Polichinelo","40 segundos")]),
  "B": dict(nome="Treino B", sub="Queima rápida",
            ex=[("Polichinelo","40 segundos"),("Escalador","30 segundos"),("Agachamento","40 segundos"),
                ("Corrida parada","40 segundos"),("Afundo","30 segundos"),("Abdominal bicicleta","40 segundos")]),
  "C": dict(nome="Treino C", sub="Bumbum, costas e braços",
            ex=[("Ponte de glúteo","15 vezes"),("Subida no degrau","12 vezes cada perna"),("Tríceps na cadeira","12 vezes"),
                ("Super-homem","12 vezes"),("Remada com mochila","12 vezes"),("Abdominal bicicleta","20 vezes")]),
  "D": dict(nome="Caminhada", sub="Andar rápido",
            ex=[("Caminhar rápido (na rua ou com o vídeo)","35 a 45 minutos"),("Alongar no final","5 minutos")]),
  "E": dict(nome="Descanso", sub="Descanso leve",
            ex=[("Caminhada bem leve","20 a 30 minutos"),("Alongamento","15 minutos")]),
}
TKL = {"A":"A","B":"B","C":"C","D":"C","E":"D"}
TKL = {"A":"A","B":"B","C":"C","D":"Caminhada","E":"Descanso"}

# ================= CAPA =================
page(f"""
<div class="cover" style="background-image:url({img('1640772')})">
  <div class="cover-shade"></div>
  <div class="cover-top">{STAR}<span>EDIÇÃO ESPECIAL DE NATAL</span>{STAR}</div>
  <div class="cover-main">
    <div class="cover-kicker">O plano completo, dia a dia</div>
    <h1>Guia para<br>perder <span>10 quilos</span></h1>
    <p class="cover-sub">Comece hoje e chegue ao <b>Natal até 5 kg mais leve</b>,<br>com o caminho pronto para conquistar os 10 kg.</p>
    <div class="cover-pills"><span>Cardápio de 24 dias</span><span>30 receitas baratas</span><span>Lista de compras com preços</span><span>Treinos com vídeo</span></div>
  </div>
  <div class="cover-foot">Sem passar fome · Sem academia · Sem remédio · Com comida de mercado</div>
</div>""", "p-cover", footer=False)

# ================= COMO USAR =================
page(f"""
<div class="inner">
<div class="eyebrow">Comece por aqui</div>
<h2 class="h2">Como usar este guia</h2>
<p class="lead">É simples. Todo dia você faz só 4 coisas:</p>
<div class="how">
  <div>{num(1,'big')}<b>Come o que está na página do dia</b><p>Cada dia tem uma página com 6 refeições e a foto de cada prato.</p></div>
  <div>{num(2,'big')}<b>Bebe 8 copos de água</b><p>Pinte um copinho na página do dia a cada copo que beber.</p></div>
  <div>{num(3,'big')}<b>Faz o treino do dia</b><p>De 20 a 40 minutos, em casa, sem aparelhos. Cada exercício tem desenho e vídeo.</p></div>
  <div>{num(4,'big')}<b>Dorme cedo</b><p>De 7 a 8 horas por noite. Dormir bem também ajuda a emagrecer.</p></div>
</div>
<h3 class="h3">A ordem do guia</h3>
<div class="order">
  <div><b>1</b><span>Lista de compras</span><em>vá ao mercado</em></div><i></i>
  <div><b>2</b><span>Receitas</span><em>veja como fazer</em></div><i></i>
  <div><b>3</b><span>Cardápio do dia</span><em>coma certinho</em></div><i></i>
  <div><b>4</b><span>Treino do dia</span><em>mexa o corpo</em></div>
</div>
<div class="box red mt"><h4>Antes de começar</h4><p>Fale com seu médico, principalmente se você tem diabetes, pressão alta, problema no coração ou nos rins, ou se toma remédio. Este guia não é para grávidas, mães que amamentam e menores de 18 anos.</p></div>
</div>""", anchor="como")

page("__TOC__")

# ================= META =================
bars = [("Semana 1", 2.0, "até −2,5 kg"), ("Semana 2", 3.2, "−1 kg"), ("Semana 3", 4.2, "−1 kg"), ("Natal", 5.0, "até −5 kg"),
        ("Janeiro", 7.5, "−2 a −3 kg"), ("Fevereiro", 9.0, "−1,5 a −2 kg"), ("Março", 10.0, "−10 kg")]
bh = "".join(f'<div class="bar"><em>{lab}</em><div class="bar-col"><i style="height:{v*10}%"></i></div><b>{t}</b></div>' for t,v,lab in bars)
page(f"""
<div class="band" style="background-image:url({img('1099680')})"></div>
<div class="inner">
<div class="eyebrow">A sua meta</div>
<h2 class="h2">Como você vai perder os 10 quilos</h2>
<p class="lead">O corpo emagrece um pouco por semana. No começo é mais rápido, porque ele também desincha. Olhe o caminho:</p>
<div class="bars">{bh}</div>
<p class="note">O número em cima de cada barra mostra quanto você já perdeu. Cada corpo é diferente. Esses números são para quem segue o plano direitinho.</p>
<div class="cols2 mt">
  <div class="box green"><h4>Até o Natal (24 dias)</h4><p>Você pode perder <b>até 5 kg</b>, desinchar, ter mais disposição e sentir a roupa mais folgada.</p></div>
  <div class="box cream"><h4>Os 10 kg completos</h4><p>Seguindo o plano depois do Natal (está no final do guia), você chega aos <b>10 kg em cerca de 3 meses</b>.</p></div>
</div>
<p class="small mt">Por que não 10 kg em 24 dias? Porque para isso a pessoa teria que passar fome. Ela perde músculo e depois engorda tudo de novo. Aqui você emagrece e <b>não volta a engordar</b>.</p>
</div>""", anchor="meta")

# ================= REGRAS =================
regras = [("Coma ovo, frango, carne ou feijão em toda refeição","Eles deixam a barriga cheia por mais tempo."),
 ("Metade do prato é salada e legume","Salada pode comer à vontade."),
 ("Beba 8 copos de água por dia","Um copo ao acordar e um antes de cada refeição."),
 ("Não tome refrigerante nem suco de caixinha","Nem bebida alcoólica. Beba água, água com limão ou chá."),
 ("Doce, só o do guia","Quer doce? Faça o bolo de caneca ou coma uma fruta."),
 ("Durma de 7 a 8 horas","Quem dorme pouco sente mais fome no outro dia."),
 ("Mexa o corpo todo dia","Faça o treino do dia e ande bastante."),
 ("Deixe a comida pronta no domingo","Comida pronta na geladeira ajuda a não sair do plano."),
 ("Coma devagar","Mastigue bem. Coma sem celular e sem televisão."),
 ("Errou? Volte na próxima refeição","Não precisa ficar sem comer para compensar.")]
items = "".join(f'<div class="rule">{num(i+1)}<div><h4>{e(t)}</h4><p>{e(d)}</p></div></div>' for i,(t,d) in enumerate(regras))
page(f"""<div class="inner"><div class="eyebrow">O segredo</div><h2 class="h2">As 10 regras de ouro</h2>
<p class="lead">Se for lembrar de uma página só, lembre desta.</p><div class="rules">{items}</div></div>""", anchor="regras")

# ================= SEMÁFORO + PRATO =================
def foodcol(cls, title, sub, items):
    lis = "".join(f"<li>{x}</li>" for x in items)
    return f'<div class="sem {cls}"><div class="sem-h"><span class="light"></span><div><b>{title}</b><em>{sub}</em></div></div><ul>{lis}</ul></div>'
page(f"""<div class="inner"><div class="eyebrow">O que comer</div><h2 class="h2">O sinal da comida</h2>
<p class="lead">Igual ao sinal de trânsito: <b class="cg">verde</b> pode, <b class="cy">amarelo</b> só um pouco, <b class="cr">vermelho</b> não pode.</p>
<div class="semgrid">
{foodcol("g","VERDE","pode comer à vontade",["Alface, couve, repolho","Tomate, pepino, cenoura","Abobrinha, chuchu, berinjela","Chá e café sem açúcar","Limão e temperos","Água"])}
{foodcol("y","AMARELO","só a quantidade do cardápio",["Arroz (4 colheres)","Feijão (1 concha)","Batata, batata-doce, mandioca","Pão (1 por dia)","Frutas (3 por dia)","Óleo (bem pouquinho)"])}
{foodcol("r","VERMELHO","não coma até o Natal",["Refrigerante e suco de caixinha","Bolo, doce, bolacha recheada","Fritura e salgadinho","Salsicha, mortadela, linguiça","Miojo e comida pronta","Bebida alcoólica"])}
</div>
<h3 class="h3">Como montar o prato</h3>
<div class="plate-wrap">
  <svg viewBox="0 0 200 200" class="plate">
    <circle cx="100" cy="100" r="96" fill="#fff" stroke="#e4ddd0" stroke-width="4"/>
    <path d="M100 100 L100 12 A88 88 0 0 1 100 188 Z" fill="#7aa874"/>
    <path d="M100 100 L100 188 A88 88 0 0 1 12 100 Z" fill="#e7b75f"/>
    <path d="M100 100 L12 100 A88 88 0 0 1 100 12 Z" fill="#c9604c"/>
    <text x="142" y="98" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">SALADA</text>
    <text x="142" y="116" text-anchor="middle" fill="#fff" font-size="10">metade do prato</text>
    <text x="58" y="68" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">CARNE</text>
    <text x="58" y="82" text-anchor="middle" fill="#fff" font-size="8.5">frango, ovo</text>
    <text x="58" y="134" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">ARROZ</text>
    <text x="58" y="148" text-anchor="middle" fill="#fff" font-size="8.5">e feijão</text>
  </svg>
  <div class="hand">
    <h4 class="mt0">Meça com a sua mão</h4>
    <div class="handrow">{num('1')}<p><b>A palma da mão</b> é o tamanho da carne ou do frango.</p></div>
    <div class="handrow">{num('2')}<p><b>A mão fechada</b> é a quantidade de arroz ou batata.</p></div>
    <div class="handrow">{num('3')}<p><b>As duas mãos abertas</b> é a quantidade de salada (ou mais).</p></div>
  </div>
</div>
</div>""", anchor="sinal")

# ================= COMPRAS COM PREÇO =================
mes = [("Arroz (de preferência integral)","2 kg",12),("Feijão","2 kg",16),("Lentilha","500 g",8),("Aveia em flocos","1 kg",14),
       ("Flocão de milho (cuscuz)","1 kg",6),("Goma de tapioca","500 g",7),("Macarrão","500 g",5),("Milho de pipoca","500 g",5),
       ("Cacau em pó","100 g",8),("Óleo","1 garrafa",8),("Temperos: colorau, orégano, canela, louro, sal","1 de cada",15),("Chá de camomila ou erva-cidreira","1 caixa",5)]
sem = [("Frango (peito, coxa ou sobrecoxa)","1,5 kg",25),("Carne moída ou acém","500 g",16),("Ovos","1 bandeja (30)",20),("Leite","3 litros",14),
       ("Iogurte natural","1 kg (ou 4 potes)",10),("Pão francês","7 pães",5),("Banana","1 dúzia",7),("Maçã, laranja e mamão","2 kg no total",12),
       ("Tomate, cebola e alho","2 kg no total",14),("Cenoura, abobrinha, chuchu","2 kg no total",12),("Abóbora, batata e batata-doce","2 kg no total",12),
       ("Alface, couve, cheiro-verde","1 maço de cada",8)]
def ptable(rows):
    tr = "".join(f'<tr><td><i class="cb"></i>{e(a)}</td><td>{e(b)}</td><td class="pr">R$ {c}</td></tr>' for a,b,c in rows)
    return f'<table class="buy"><tr><th>O que comprar</th><th>Quanto</th><th>Preço médio</th></tr>{tr}<tr class="tot"><td colspan="2">Total aproximado</td><td class="pr">R$ {sum(r[2] for r in rows)}</td></tr></table>'
page(f"""<div class="inner"><div class="eyebrow">Mercado</div><h2 class="h2">Lista de compras</h2>
<p class="lead sm">Tudo pensado para <b>1 pessoa</b>, com coisas de mercado de bairro e feira. Marque o quadradinho do que já pegou.</p>
<div class="cols2 top">
 <div><h3 class="h3 mt0">Compra do mês <small>(dura as 4 semanas)</small></h3>{ptable(mes)}</div>
 <div><h3 class="h3 mt0">Compra da semana <small>(repita toda semana)</small></h3>{ptable(sem)}</div>
</div>
<div class="cols2 mt">
<div class="box green"><h4>Quanto vai gastar</h4><p>Mais ou menos <b>R$ {sum(r[2] for r in sem)} por semana</b> e <b>R$ {sum(r[2] for r in mes)} uma vez no mês</b>. No mês todo, dá uns <b>R$ {round((4*sum(r[2] for r in sem)+sum(r[2] for r in mes))/10)*10}</b> para comer o dia inteiro: perto do preço de uma cesta básica.</p></div>
<div class="box cream"><h4>Como gastar menos</h4><p>Compre frutas e legumes na feira, no fim da feira. Prefira coxa e sobrecoxa (tire a pele). Troque a carne por ovo. Compre a marca mais barata de arroz, feijão e aveia.</p></div>
</div>
<p class="small">Os preços são uma média e mudam de cidade para cidade. Use como base.</p>
</div>""", anchor="compras")

page(f"""<div class="band" style="background-image:url({img('1640775')})"></div><div class="inner"><div class="eyebrow">Domingo de preparo</div><h2 class="h2">Deixe a semana pronta em 1 hora e meia</h2>
<p class="lead">No domingo, faça isto e guarde em potes na geladeira:</p>
<div class="prep">
 <div>{num(1)}<p>Cozinhe 1 kg de frango e desfie metade dele.</p></div>
 <div>{num(2)}<p>Faça arroz e feijão para 4 dias.</p></div>
 <div>{num(3)}<p>Cozinhe 6 ovos.</p></div>
 <div>{num(4)}<p>Lave e seque as folhas da salada.</p></div>
 <div>{num(5)}<p>Pique cenoura, abobrinha e chuchu.</p></div>
 <div>{num(6)}<p>Corte as frutas e guarde em potes.</p></div>
</div>
<div class="box green mt"><h4>Por que isso ajuda?</h4><p>Quando bate a fome e a comida já está pronta, fica fácil seguir o plano. Sem comida pronta, a gente acaba pedindo lanche.</p></div>
</div>""")

# ================= RECEITAS =================
def divider(title, sub, image, anchor):
    page(f"""<div class="divider" style="background-image:url({img(image)})"><div class="div-shade"></div>
<div class="div-text"><div class="div-line"></div><h2>{title}</h2><p>{sub}</p></div></div>""", "p-full", footer=False, anchor=anchor)

divider("As 30 receitas", "Fáceis, baratas e gostosas. Uma foto para você saber como fica.", "1640773", "receitas")
PALETTE = dict(cafe="#d79a2b", lanche="#5f9a58", almoco="#c9604c", jantar="#3f6b57", ceia="#8a6fa8")
idx_page = nextpage(); page("__IDX__")
RPAGE = {}
def recipe_card(r):
    ing = "".join(f"<li>{e(x)}</li>" for x in r["ing"])
    prep = "".join(f"<li>{num(i+1,'sm')}<p>{e(x)}</p></li>" for i,x in enumerate(r["prep"]))
    return f"""
<div class="recipe">
  <div class="rimg" style="background-image:url({img(r['img'])})"><span class="rnum" style="background:{PALETTE[r['cat']]}">Receita {r['id']}</span></div>
  <div class="rbody">
    <div class="rcat" style="color:{PALETTE[r['cat']]}">{CAT_NAME[r['cat']]}</div>
    <h3>{e(r['nome'])}</h3>
    <div class="rmeta"><span>Tempo: {r['tempo']}</span><span>Serve: {r['porcoes']} {'pessoa' if r['porcoes']=='1' else 'pessoas'}</span></div>
    <div class="rcols">
      <div><h5>Você vai precisar de</h5><ul class="ing">{ing}</ul></div>
      <div><h5>Como fazer</h5><ol class="steps2">{prep}</ol></div>
    </div>
    <div class="rtip"><b>Dica:</b> {e(r['dica'])}</div>
  </div>
</div>"""
for i in range(0, 30, 2):
    RPAGE[RECIPES[i]["id"]] = RPAGE[RECIPES[i+1]["id"]] = nextpage()
    page('<div class="inner rinner">' + recipe_card(RECIPES[i]) + recipe_card(RECIPES[i+1]) + '</div>')
idx = ""
for cat in ["cafe","lanche","almoco","jantar","ceia"]:
    lis = "".join(f'<a class="ri" href="#p{RPAGE[r["id"]]}"><div class="th" style="background-image:url({img(r["img"])})"></div><span>{r["id"]}. {e(r["nome"])}</span><b>pág. {RPAGE[r["id"]]}</b></a>' for r in RECIPES if r["cat"]==cat)
    idx += f'<div class="ridx"><h4 style="color:{PALETTE[cat]}">{CAT_NAME[cat]}</h4>{lis}</div>'
pages[idx_page-1][0] = f'<div class="inner"><div class="eyebrow">Receitas</div><h2 class="h2">Todas as receitas</h2><div class="ridxgrid">{idx}</div></div>'

# ================= CARDÁPIO =================
divider("Cardápio dia a dia", "Uma página para cada dia, de 1 a 24 de dezembro.", "793765", "cardapio")
WD = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"]
WK = {0:"A", 1:"B", 2:"C", 3:"D", 4:"A", 5:"B", 6:"E"}
LM = [7, 8, 11, 29, 7, 8, 11]     # lanche da manhã
CT = [9, 12, 10, 2, 9, 12, 7]     # café da tarde
CE = [28, 30, 29]
def rounds(d): return 3 if d <= 7 else (4 if d <= 21 else 5)

page(f"""<div class="inner"><div class="eyebrow">Antes do cardápio</div><h2 class="h2">Como ler a página do dia</h2>
<div class="howday">
 <div>{num(1)}<p>No alto da página está <b>o dia</b>. Abra a página do dia de hoje.</p></div>
 <div>{num(2)}<p>Cada quadro é <b>uma refeição</b>, com o horário e a foto do prato.</p></div>
 <div>{num(3)}<p>Embaixo da foto diz <b>a página da receita</b>, para você ver como fazer.</p></div>
 <div>{num(4)}<p>No almoço e no jantar, coma também <b>salada à vontade</b>.</p></div>
 <div>{num(5)}<p>No fim da página está <b>o treino do dia</b>.</p></div>
 <div>{num(6)}<p>Pinte <b>um copinho</b> para cada copo de água. A meta é 8.</p></div>
</div>
<div class="box green mt"><h4>Pode trocar?</h4><p>Pode. Se não gostar de um prato, troque por outro da mesma refeição. Exemplo: troque um almoço por outro almoço da lista de receitas.</p></div>
<div class="box cream mt"><h4>E quem é homem ou faz trabalho pesado?</h4><p>Coloque 2 colheres a mais de arroz no almoço e coma 1 fruta a mais no lanche.</p></div>
</div>""")

days = []
start = datetime.date(2026, 12, 1)
for d in range(1, 25):
    dt = start + datetime.timedelta(days=d-1)
    tk = "E" if d == 24 else WK[dt.weekday()]
    meals = [("7h", "Café da manhã", 1 + (d-1) % 6, ""),
             ("10h", "Lanche da manhã", LM[(d-1) % 7], ""),
             ("12h30", "Almoço", 13 + ((d-1)*3) % 8, "+ salada à vontade"),
             ("16h", "Café da tarde", CT[(d-1) % 7], ""),
             ("19h30", "Jantar", 21 + ((d-1)*5) % 6, "+ salada à vontade"),
             ("21h30", "Ceia", CE[(d-1) % 3], "")]
    if d == 24:
        meals[4] = ("20h", "Ceia de Natal", 27, "+ saladas. Veja a página da Ceia de Natal leve")
        meals[5] = ("—", "Sobremesa", 8, "ou 1 fatia fina de panetone")
    days.append((d, dt, tk, meals))

for d, dt, tk, meals in days:
    cards = ""
    for h, m, rid, extra in meals:
        r = R[rid]
        cards += f"""<div class="meal"><div class="mph" style="background-image:url({img(r['img'])})"><span class="mh">{h}</span></div>
<div class="mb"><b class="mn">{m}</b><span class="mr">{e(r['nome'])}</span>{f'<em>{extra}</em>' if extra else ''}<a class="mp" href="#p{RPAGE[rid]}">Receita {rid} · página {RPAGE[rid]}</a></div></div>"""
    t = TREINOS[tk]
    if tk in "ABC":
        tt = f'<b>{t["nome"]}: {t["sub"]}.</b> Faça os 6 exercícios e repita <b>{rounds(d)} vezes</b>.'
    elif tk == "D":
        tt = '<b>Caminhada.</b> Ande rápido de 35 a 45 minutos.'
    else:
        tt = '<b>Descanso.</b> Caminhada leve e alongamento.'
    if d == 24: tt = '<b>Descanso.</b> Caminhada de 30 minutos de manhã.'
    note = ""
    page(f"""<div class="inner dayp">
<div class="dhead"><div class="dnum"><small>DIA</small><b>{d}</b></div><div><h2>{WD[dt.weekday()]}</h2><p>{dt.day} de dezembro</p></div>
<div class="dleft">{25-d} {'dia' if 25-d==1 else 'dias'} para o Natal</div></div>
<div class="meals">{cards}</div>
<div class="dfoot">
  <div class="dtreino"><span class="tk tk{tk}bg">{TKL[tk] if tk in 'ABC' else ''}</span><div><small>TREINO DE HOJE</small><p>{tt}</p></div><span class="done"><i class="cb"></i>Feito</span></div>
  <div class="dwater"><small>ÁGUA: PINTE UM COPO A CADA COPO QUE BEBER</small><div class="cups">{''.join('<i class="cup"></i>' for _ in range(8))}</div></div>
</div>{note}
</div>""", anchor="dia1" if d == 1 else None)

# ================= TREINOS =================
divider("Treinos em casa", "Sem academia e sem aparelhos. Com desenho e vídeo de cada exercício.", "2294361", "treinos")
WDS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
cal = "".join(f'<div class="cal tk{tk}bg"><b>{d}</b><span>{WDS[dt.weekday()]}</span><em>{TREINOS[tk]["nome"]}</em></div>' for d,dt,tk,_ in days)
def tcard(k):
    t = TREINOS[k]
    rows = "".join(f'<li><span>{e(a)}</span><b>{e(b)}</b></li>' for a,b in t["ex"])
    return f'<div class="tcard tk{k}bd"><h4>{t["nome"]}</h4><p class="muted">{t["sub"]}</p><ul>{rows}</ul></div>'
page(f"""<div class="inner"><div class="eyebrow">Calendário</div><h2 class="h2">Qual treino fazer em cada dia</h2>
<div class="calgrid">{cal}</div>
<h3 class="h3">Como fazer o treino</h3>
<div class="how3">
 <div>{num(1,'big')}<b>Esquente o corpo</b><p>5 minutos marchando no lugar e girando os braços.</p></div>
 <div>{num(2,'big')}<b>Faça a rodada</b><p>Faça os 6 exercícios, um depois do outro. Descanse 1 minuto. Repita quantas vezes a página do dia mandar.</p></div>
 <div>{num(3,'big')}<b>Alongue</b><p>5 minutos esticando as pernas, os braços e as costas, devagar.</p></div>
</div>
<div class="tgrid">{''.join(tcard(k) for k in 'ABCDE')}</div>
</div>""", anchor="calendario")

def excard(x):
    return f"""<div class="exc">
  <h4>{e(x['nome'])}</h4>
  <div class="exc-figs"><div><em>1. Começa assim</em>{figure(x['a'], x.get('pre',''))}</div><div class="arrow">→</div><div><em>2. Vai até aqui</em>{figure(x['b'], x.get('pre',''))}</div></div>
  <ol>{''.join(f'<li>{e(s)}</li>' for s in x['passos'])}</ol>
  <div class="exc-var"><span class="v1"><b>Mais fácil:</b> {e(x['facil'])}</span><span class="v3"><b>Mais difícil:</b> {e(x['dificil'])}</span></div>
  <div class="exc-vid">{qr(x['video'])}<div><b>Assista ao vídeo</b><small>Aponte a câmera do celular para o quadrado ou clique:</small><a href="{x['video']}">{e(x['video'].replace('https://',''))}</a></div></div>
</div>"""
for i in range(0, len(EX), 4):
    chunk = EX[i:i+4]
    extra = ""
    if len(chunk) < 4:
        vids = "".join(f'<div class="vrow">{qr(u)}<div><b>{e(t)}</b><em>{e(s)}</em><a href="{u}">{e(u.replace("https://",""))}</a></div></div>' for t,u,s in VIDEOS_TREINO)
        extra = f'<div class="vidbox"><h4>Treinos completos para fazer junto com o vídeo</h4>{vids}</div>'
        page(f'<div class="inner"><div class="eyebrow">Exercícios passo a passo</div><div class="exgrid one">{"".join(excard(x) for x in chunk)}{extra}</div></div>')
    else:
        page(f'<div class="inner"><div class="eyebrow">Exercícios passo a passo</div><div class="exgrid">{"".join(excard(x) for x in chunk)}</div></div>', anchor="exercicios" if i == 0 else None)

page(f"""<div class="inner"><div class="eyebrow">Outras opções</div><h2 class="h2">Não deu para fazer o treino do dia?</h2>
<p class="lead">Sem problema. Faça uma destas coisas no lugar:</p>
<div class="photo-row">
  <div style="background-image:url({img('3768916')})"><span>Bicicleta</span></div>
  <div style="background-image:url({img('3823039')})"><span>Alongamento</span></div>
  <div style="background-image:url({img('1552242')})"><span>Treino em grupo</span></div>
  <div style="background-image:url({img('4162449')})"><span>Luta</span></div>
</div>
<table class="tbl wide">
<tr><th>No lugar do…</th><th>Você pode fazer…</th><th>Por quanto tempo</th></tr>
<tr><td>Treino A ou C</td><td>Subir e descer escada</td><td>20 minutos</td></tr>
<tr><td>Treino B</td><td>Pular corda: 1 minuto pulando e 30 segundos parado</td><td>15 minutos</td></tr>
<tr><td>Treino B</td><td>Bicicleta: 30 segundos rápido e 1 minuto devagar</td><td>20 minutos</td></tr>
<tr><td>Caminhada</td><td>Dançar, nadar ou andar de bicicleta</td><td>40 minutos</td></tr>
<tr><td>Descanso</td><td>Alongamento com o vídeo do guia</td><td>15 minutos</td></tr>
</table>
<div class="cols2 mt">
<div class="box green"><h4>Ande mais no dia a dia</h4><p>Desça um ponto antes do ônibus, use a escada e ande enquanto fala no telefone. A meta é 8 mil passos por dia (o celular conta).</p></div>
<div class="box red"><h4>Doeu? Pare.</h4><p>Cansaço é normal. Dor forte não é. Se doer, faça a versão mais fácil. Se continuar doendo, procure um médico.</p></div>
</div></div>""")

# ================= TROCAS =================
trocas = [("Pão francês inteiro","Pão sem miolo, tapioca ou cuscuz"),("Muito arroz","4 colheres de arroz e mais salada"),
 ("Macarrão com molho branco","Macarrão com molho de tomate"),("Frango","Ovo, carne moída ou sardinha"),
 ("Refrigerante","Água com limão ou chá gelado sem açúcar"),("Chocolate","Bolo de caneca (receita 10)"),
 ("Salgadinho de pacote","Pipoca de panela (receita 9)"),("Fritura","Assado no forno ou feito na frigideira sem óleo"),
 ("Açúcar no café","Café puro ou com canela"),("Bolacha recheada","Banana com aveia e canela")]
rows = "".join(f'<div class="swap"><s>{e(b)}</s><span class="sa">→</span><b>{e(c)}</b></div>' for b,c in trocas)
page(f"""<div class="band" style="background-image:url({img('1640770')})"></div>
<div class="inner"><div class="eyebrow">Trocas</div><h2 class="h2">Não tem ou não gosta? Troque</h2>
<p class="lead sm">Do lado esquerdo, o que você deixa de comer. Do lado direito, o que você come no lugar.</p>
<div class="swaps">{rows}</div>
<div class="cols3 mt">
  <div class="box cream"><h4>Não come carne?</h4><p>Use ovo, feijão, lentilha e grão-de-bico.</p></div>
  <div class="box cream"><h4>Leite faz mal?</h4><p>Use leite sem lactose.</p></div>
  <div class="box cream"><h4>Muita fome?</h4><p>Coma mais salada e beba um copo de água.</p></div>
</div></div>""", anchor="trocas")

# ================= NATAL =================
divider("Ceia de Natal leve", "Aproveite a festa e acorde no dia 25 sem culpa.", "616354", "natal")
page(f"""<div class="inner"><div class="eyebrow">Noite de Natal</div><h2 class="h2">O plano para o dia 24</h2>
<div class="cols2">
  <div>
    <h3 class="h3 mt0">Durante o dia</h3>
    <ul class="check"><li>Coma todas as refeições. Não fique sem comer para "guardar espaço".</li><li>Faça uma caminhada de 30 minutos de manhã.</li><li>Beba 6 copos de água até as 6 da tarde.</li></ul>
    <h3 class="h3">Na ceia</h3>
    <ul class="check"><li>Comece pela salada.</li><li>Escolha <b>só 1</b>: arroz, farofa ou batata.</li><li>Prefira frango assado (receita 27), peru ou lombo, sem a pele.</li><li>Sobremesa: 1 pedaço pequeno do que você mais gosta.</li><li>Bebida alcoólica: no máximo 1 taça.</li></ul>
  </div>
  <div>
    <div class="photo-tall" style="background-image:url({img('616354')})"></div>
    <div class="box green mt"><h4>O prato de Natal</h4><p>Metade: salada e legumes<br>Um pedaço: frango, peru ou lombo<br>Um pouco: arroz ou batata<br>Depois: 1 fruta (uva, pêssego ou manga)</p></div>
  </div>
</div>
<div class="box red mt"><h4>E no dia 25?</h4><p>Volte para o plano no café da manhã. Um dia de festa não estraga 24 dias de esforço.</p></div>
</div>""")

page(f"""<div class="inner"><div class="eyebrow">Depois do Natal</div><h2 class="h2">O caminho até os 10 quilos</h2>
<p class="lead">O Natal é uma parada no meio do caminho. Continue assim:</p>
<div class="road">
  <div>{num(1)}<h4>Dezembro</h4><p>Siga este guia, dia a dia.</p><b>até −5 kg</b></div>
  <div>{num(2)}<h4>Janeiro</h4><p>Volte para o dia 1 do cardápio e repita tudo.</p><b>−2 a −3 kg</b></div>
  <div>{num(3)}<h4>Fevereiro e março</h4><p>Repita de novo e faça os exercícios na versão mais difícil.</p><b>chega aos −10 kg</b></div>
  <div>{num(4)}<h4>Depois</h4><p>Coma um pouco mais de arroz e continue com os hábitos.</p><b>o peso fica</b></div>
</div>
<h3 class="h3">A balança parou de descer?</h3>
<ul class="check"><li>Confira se não está colocando óleo, arroz ou pão demais.</li><li>Troque o dia de caminhada por mais um Treino B.</li><li>Durma mais e beba mais água.</li><li>Meça a barriga com uma fita: às vezes a barriga diminui antes do peso.</li></ul>
<div class="photo-wide mt" style="background-image:url({img('1132047')})"></div>
</div>""", anchor="depois")

trs = "".join(f'<tr><td>{lab}</td><td></td><td></td><td></td></tr>' for lab in ["Começo (1/12)","Semana 1 (8/12)","Semana 2 (15/12)","Semana 3 (22/12)","Natal (24/12)","Fim de janeiro","Fim de fevereiro","Fim de março"])
habit = "".join(f'<th>{d}</th>' for d in range(1,25))
hrows = "".join(f'<tr><td>{h}</td>' + "<td></td>"*24 + "</tr>" for h in ["Bebi 8 copos","Fiz o treino","Segui o cardápio","Não comi doce","Dormi bem"])
page(f"""<div class="inner"><div class="eyebrow">Acompanhamento</div><h2 class="h2">Meu progresso</h2>
<p class="lead sm">Suba na balança 1 vez por semana, de manhã, antes de comer. Anote aqui:</p>
<table class="track"><tr><th>Dia</th><th>Peso (kg)</th><th>Barriga (cm)</th><th>Quadril (cm)</th></tr>{trs}</table>
<h3 class="h3">Marque um X em cada dia que cumprir</h3>
<table class="habit"><tr><th></th>{habit}</tr>{hrows}</table>
<div class="cols2 mt">
<div class="box cream"><h4>Minha meta</h4><p class="lines">Peso hoje: ________ kg &nbsp;&nbsp; Meta: ________ kg<br>Eu quero emagrecer porque: ________________<br>________________________________________</p></div>
<div class="box green"><h4>Tire uma foto hoje</h4><p>De frente e de lado, com a mesma roupa. Tire outra no Natal e compare. Ver a diferença anima muito.</p></div>
</div></div>""", anchor="progresso")

page(f"""<div class="cover back" style="background-image:url({img('1640775')})"><div class="cover-shade"></div>
<div class="back-text">{STAR}<h2>O melhor presente de Natal<br>é cuidar de você.</h2><p>Um dia de cada vez. Uma refeição de cada vez.<br>Boas festas e bons resultados!</p>
<small>Este guia serve para orientar e não substitui o médico, o nutricionista ou o professor de educação física. Os resultados mudam de pessoa para pessoa. Preços aproximados.<br>Fotos: Pexels (uso livre). Vídeos: canais públicos do YouTube.</small></div></div>""", "p-cover", footer=False)

# ================= TOC + HTML =================
anchors = {a: n for n,(b,c,f,a) in enumerate(pages, start=1) if a}
toc_items = [("Como usar este guia","como"),("Como você vai perder os 10 quilos","meta"),("As 10 regras de ouro","regras"),
 ("O sinal da comida e o prato certo","sinal"),("Lista de compras com preços","compras"),("As 30 receitas","receitas"),
 ("Cardápio dia a dia (1 a 24 de dezembro)","cardapio"),("Calendário de treinos","calendario"),("Exercícios com desenho e vídeo","exercicios"),
 ("Trocas de comida","trocas"),("Ceia de Natal leve","natal"),("Depois do Natal: até os 10 kg","depois"),("Meu progresso","progresso")]
toc = "".join(f'<a class="toci" href="#p{anchors[k]}">{num(i+1)}<span class="tt">{t}</span><span class="dots"></span><b>{anchors[k]}</b></a>' for i,(t,k) in enumerate(toc_items))
toc_html = f'<div class="inner"><div class="eyebrow">Sumário</div><h2 class="h2">O que tem aqui dentro</h2><div class="toc">{toc}</div></div>'

body = ""
for n,(b,cls,foot,a) in enumerate(pages, start=1):
    if b == "__TOC__": b = toc_html
    f = f'<div class="pfoot"><span>Guia para perder 10 quilos · Edição de Natal</span><span>{n}</span></div>' if foot else ""
    body += f'<section class="page {cls}" id="p{n}">{b}{f}</section>\n'

css = open(os.path.join(HERE, "style3.css"), encoding="utf-8").read()
out = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Guia para perder 10 quilos</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{body}</body></html>"""
open(os.path.join(HERE, "guia.html"), "w", encoding="utf-8").write(out)
print("pages:", len(pages))
