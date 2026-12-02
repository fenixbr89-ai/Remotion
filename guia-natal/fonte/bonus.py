# -*- coding: utf-8 -*-
# Gera os 3 bônus em HTML (depois render_bonus.js transforma em PDF).
import os, html
HERE = os.path.dirname(os.path.abspath(__file__))
e = html.escape
def img(i): return f"img/{i}.jpg"
def num(n, cls=""): return f'<span class="num {cls}">{n}</span>'
CSS = open(os.path.join(HERE, "style3.css"), encoding="utf-8").read() + """
.bn-tag{display:inline-block;background:#e2651c;color:#fff;font-family:Montserrat,Arial;font-weight:900;font-size:10pt;letter-spacing:.18em;padding:1.5mm 4mm;border-radius:2mm;margin:0 auto}
.cv-top2{text-align:center;margin-bottom:2mm}
.cv-b2{font-size:50pt;letter-spacing:-.01em}
.cv-n2{font-size:58pt;letter-spacing:-.02em}
.cv-one{flex:1;margin-top:9mm;border-radius:3mm;background-size:cover;background-position:center}
.menu2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm}
.menu2 div{background:#fff;border:1px solid var(--line);border-radius:4mm;overflow:hidden}
.menu2 .ph{height:24mm;background-size:cover;background-position:center}
.menu2 .tx{padding:3mm 4mm}
.menu2 b{display:block;color:var(--red);font-size:8.5pt;letter-spacing:.1em;text-transform:uppercase}
.menu2 span{font-weight:800;color:var(--green);font-size:11pt}
.wk{width:100%;border-collapse:collapse;background:#fff;font-size:10pt}
.wk th{background:var(--green);color:#fff;padding:2mm;text-align:left;font-size:9pt}
.wk td{border:1px solid var(--line);height:9.5mm;padding:0 2mm}
.wk td:first-child{font-weight:800;color:var(--green);width:30mm}
.tip{display:flex;gap:3mm;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:3mm;padding:4mm;margin-bottom:3mm}
.tip p{margin:0}
.tip h4{margin:0 0 1mm;color:var(--green);font-size:11.5pt}
"""

def cover(tag, l1, l2, l3, sub, photo, foot):
    return f"""<div class="cv"><div class="cv-spine"></div>
<div class="cv-top2"><span class="bn-tag">{tag}</span></div>
<div class="cv-top" style="margin-top:3mm">GUIA PARA PERDER 10 QUILOS · EDIÇÃO DE NATAL</div>
<h1 class="cv-title"><span class="cv-s">{l1}</span><span class="cv-b cv-b2">{l2}</span><span class="cv-n cv-n2">{l3}</span></h1>
<p class="cv-sub">{sub}</p>
<div class="cv-one" style="background-image:url({img(photo)})"></div>
<div class="cv-foot">{foot}</div></div>"""

def recipe_card(r):
    ing = "".join(f"<li>{e(x)}</li>" for x in r["ing"])
    prep = "".join(f"<li>{num(i+1,'sm')}<p>{e(x)}</p></li>" for i,x in enumerate(r["prep"]))
    return f"""<div class="recipe"><div class="rimg" style="background-image:url({img(r['img'])})"><span class="rnum" style="background:#c9604c">Receita {r['n']}</span></div>
<div class="rbody"><div class="rcat" style="color:#c9604c">Ceia de Natal</div><h3>{e(r['nome'])}</h3>
<div class="rmeta"><span>Tempo: {r['tempo']}</span><span>Serve: {r['porcoes']} pessoas</span></div>
<div class="rcols"><div><h5>Você vai precisar de</h5><ul class="ing">{ing}</ul></div><div><h5>Como fazer</h5><ol class="steps2">{prep}</ol></div></div>
<div class="rtip"><b>Dica:</b> {e(r['dica'])}</div></div></div>"""

def doc(name, title, pages):
    body = ""
    for n,(b,cls,foot) in enumerate(pages, start=1):
        f = f'<div class="pfoot"><span>{title}</span><span>{n}</span></div>' if foot else ""
        body += f'<section class="page {cls}">{b}{f}</section>\n'
    out = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Nunito:wght@400;600;700;800&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>{body}</body></html>"""
    open(os.path.join(HERE, name), "w", encoding="utf-8").write(out)
    print(name, len(pages))

# =====================================================================
# BÔNUS 1 · CEIA DE NATAL LEVE
# =====================================================================
CEIA = [
 dict(n=1, nome="Frango assado de Natal", tempo="1h20", porcoes="6", img="616354",
      ing=["1 frango inteiro ou 6 coxas e sobrecoxas", "Suco de 2 laranjas e 1 limão", "4 dentes de alho amassados", "Alecrim, colorau e sal", "Batata, cenoura e cebola"],
      prep=["Tempere o frango com os sucos, o alho, o alecrim, o colorau e o sal.", "Deixe na geladeira de um dia para o outro.", "Asse coberto com papel-alumínio por 50 minutos.", "Tire o papel, coloque os legumes em volta e asse mais 25 minutos."],
      dica="Tire a pele na hora de comer. É ali que fica quase toda a gordura."),
 dict(n=2, nome="Salpicão leve com iogurte", tempo="20 min", porcoes="6", img="1213710",
      ing=["2 xícaras de frango desfiado", "2 cenouras raladas", "1 maçã picada", "1 pote de iogurte natural (170 g)", "1 colher de mostarda, cheiro-verde e sal"],
      prep=["Misture o iogurte com a mostarda e o sal.", "Junte o frango, a cenoura e a maçã.", "Misture bem e coloque o cheiro-verde.", "Deixe na geladeira até a hora de servir."],
      dica="O iogurte substitui a maionese e deixa o salpicão com muito menos gordura."),
 dict(n=3, nome="Arroz colorido de Natal", tempo="30 min", porcoes="6", img="21822134",
      ing=["2 xícaras de arroz", "1 cenoura em cubinhos", "1/2 pimentão picado", "1/2 xícara de milho ou ervilha", "Cebola, alho e cheiro-verde"],
      prep=["Refogue a cebola e o alho com um fio de óleo.", "Junte a cenoura, o pimentão e o arroz e mexa.", "Coloque 4 xícaras de água quente e sal.", "Cozinhe até secar e junte o milho e o cheiro-verde."],
      dica="Os legumes deixam o arroz bonito na mesa e fazem a porção render."),
 dict(n=4, nome="Legumes assados", tempo="40 min", porcoes="6", img="16699418",
      ing=["1 pedaço de abóbora", "2 cenouras", "2 batatas", "1 cebola", "Alecrim, sal e 1 colher de óleo"],
      prep=["Corte tudo em pedaços grandes.", "Misture com o óleo, o sal e o alecrim.", "Espalhe numa forma, sem amontoar.", "Asse a 200 graus por 35 a 40 minutos, mexendo na metade."],
      dica="Pode assar junto com o frango, na mesma forma."),
 dict(n=5, nome="Salada colorida de Natal", tempo="15 min", porcoes="6", img="1059905",
      ing=["1 pé de alface", "2 tomates", "1 pepino", "1 cenoura ralada", "1 manga ou 1 laranja em gomos", "Limão, sal e cheiro-verde"],
      prep=["Lave e rasgue as folhas.", "Corte o tomate, o pepino e a fruta.", "Monte numa travessa grande, com a cenoura por cima.", "Tempere com limão e sal só na hora de servir."],
      dica="Coloque esta salada bem no meio da mesa. Quem começa pela salada come menos do resto."),
 dict(n=6, nome="Salada de frutas com iogurte", tempo="15 min", porcoes="6", img="1132047",
      ing=["2 bananas", "2 laranjas", "1 maçã", "1 fatia de mamão ou melancia", "1 pote de iogurte natural", "Canela"],
      prep=["Corte as frutas em pedaços.", "Misture numa tigela grande.", "Sirva com uma colher de iogurte por cima.", "Polvilhe canela."],
      dica="É a sobremesa da ceia. Se quiser panetone, coma 1 fatia fina e pule a salada de frutas."),
]
p = []
p.append((cover("BÔNUS 1", "CEIA DE", "NATAL", "LEVE", "Aproveite a festa com a família e acorde no dia 25 sem culpa", "616354", "Plano do dia 24 · 6 receitas da ceia · O prato certo · O dia 25"), "p-cover", False))
p.append((f"""<div class="inner"><div class="eyebrow">Comece por aqui</div><h2 class="h2">A ceia não precisa estragar nada</h2>
<p class="lead">Uma noite de festa não apaga semanas de esforço. O que atrapalha é exagerar no dia 24, no dia 25 e no resto da semana. Com este plano você come bem, aproveita e volta para a rotina no dia seguinte.</p>
<div class="how">
<div>{num(1,'big')}<b>Coma normal durante o dia</b><p>Não fique sem comer para "guardar espaço". Quem chega com fome na ceia come o dobro.</p></div>
<div>{num(2,'big')}<b>Comece pela salada</b><p>Encha metade do prato com salada e legumes antes de pegar o resto.</p></div>
<div>{num(3,'big')}<b>Escolha só 1 carboidrato</b><p>Arroz, farofa ou batata. Só um deles, não os três.</p></div>
<div>{num(4,'big')}<b>Volte no dia 25</b><p>No café da manhã do dia 25 você já volta para o cardápio do guia.</p></div>
</div>
<div class="photo-wide mt" style="background-image:url({img('6210955')})"></div>
</div>""", "", True))
p.append((f"""<div class="inner"><div class="eyebrow">Dia 24 de dezembro</div><h2 class="h2">O plano do dia, hora a hora</h2>
<table class="tbl wide">
<tr><th>Hora</th><th>O que fazer</th></tr>
<tr><td><b>7h</b></td><td>Café da manhã normal do guia, com ovo ou frango.</td></tr>
<tr><td><b>8h</b></td><td>Caminhada de 30 minutos. Ajuda a chegar mais leve na festa.</td></tr>
<tr><td><b>10h</b></td><td>Lanche: 1 fruta.</td></tr>
<tr><td><b>12h30</b></td><td>Almoço leve: frango, salada e 3 colheres de arroz.</td></tr>
<tr><td><b>16h</b></td><td>Café da tarde: iogurte com aveia ou 1 ovo cozido. Não pule.</td></tr>
<tr><td><b>Até 18h</b></td><td>Beba pelo menos 6 copos de água.</td></tr>
<tr><td><b>20h</b></td><td>Ceia: siga o prato da próxima página.</td></tr>
<tr><td><b>Depois</b></td><td>Sobremesa pequena e água. Nada de beliscar até tarde.</td></tr>
</table>
<div class="cols2 mt">
<div class="box green"><h4>Na mesa</h4><p>Sirva o seu prato uma vez só. Coma devagar, conversando. Repetir é o que mais engorda na ceia.</p></div>
<div class="box red"><h4>Bebida</h4><p>No máximo 1 taça. Para cada copo de bebida, beba um copo de água. Refrigerante, só o zero.</p></div>
</div></div>""", "", True))
p.append((f"""<div class="inner"><div class="eyebrow">O prato certo</div><h2 class="h2">Como montar o prato da ceia</h2>
<div class="plate-wrap">
  <svg viewBox="0 0 200 200" class="plate">
    <circle cx="100" cy="100" r="96" fill="#fff" stroke="#e4ddd0" stroke-width="4"/>
    <path d="M100 100 L100 12 A88 88 0 0 1 100 188 Z" fill="#7aa874"/>
    <path d="M100 100 L100 188 A88 88 0 0 1 12 100 Z" fill="#e7b75f"/>
    <path d="M100 100 L12 100 A88 88 0 0 1 100 12 Z" fill="#c9604c"/>
    <text x="142" y="98" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">SALADA E</text>
    <text x="142" y="114" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">LEGUMES</text>
    <text x="58" y="72" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">FRANGO</text>
    <text x="58" y="138" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">ARROZ</text>
  </svg>
  <div class="hand"><h4 class="mt0">Na prática</h4>
    <div class="handrow">{num(1)}<p><b>Metade do prato:</b> salada colorida (receita 5) e legumes assados (receita 4).</p></div>
    <div class="handrow">{num(2)}<p><b>Um quarto:</b> frango assado (receita 1), sem a pele, ou peru, chester ou lombo.</p></div>
    <div class="handrow">{num(3)}<p><b>Um quarto:</b> arroz colorido (receita 3) <i>ou</i> farofa <i>ou</i> batata.</p></div>
    <div class="handrow">{num(4)}<p><b>Junto:</b> 2 colheres de salpicão leve (receita 2).</p></div>
  </div>
</div>
<h3 class="h3">O cardápio da ceia</h3>
<div class="menu2">
{''.join(f'<div><div class="ph" style="background-image:url({img(r["img"])})"></div><div class="tx"><b>Receita {r["n"]}</b><span>{e(r["nome"])}</span></div></div>' for r in CEIA)}
</div></div>""", "", True))
for i in range(0, 6, 2):
    p.append(('<div class="inner rinner">' + recipe_card(CEIA[i]) + recipe_card(CEIA[i+1]) + '</div>', "", True))
trocas = [("Maionese no salpicão","Iogurte natural com mostarda"),("Farofa com bacon e muita manteiga","Farofa com cenoura ralada, couve e 1 colher de manteiga"),
 ("Arroz com passas e castanhas","Arroz colorido com legumes"),("Pavê e torta","Salada de frutas com iogurte"),("Refrigerante comum","Água com gás, limão e hortelã"),
 ("Panetone inteiro","1 fatia fina de panetone"),("Pernil com gordura","Frango ou lombo assado, sem a gordura")]
rows = "".join(f'<div class="swap"><s>{e(a)}</s><span class="sa">→</span><b>{e(b)}</b></div>' for a,b in trocas)
p.append((f"""<div class="inner"><div class="eyebrow">Trocas da ceia</div><h2 class="h2">Os pratos de sempre, mais leves</h2>
<p class="lead sm">Do lado esquerdo, o prato tradicional. Do lado direito, a versão leve.</p>
<div class="swaps">{rows}</div>
<h3 class="h3">E no dia 25?</h3>
<div class="tip">{num(1)}<div><h4>Café da manhã</h4><p>Volte para o guia: ovo, fruta e café sem açúcar.</p></div></div>
<div class="tip">{num(2)}<div><h4>Sobras da ceia</h4><p>Use o frango e os legumes da ceia no almoço, com salada. Doce que sobrou: dê, congele ou guarde para comer 1 pedaço pequeno por dia.</p></div></div>
<div class="tip">{num(3)}<div><h4>Mexa o corpo</h4><p>Faça uma caminhada de 30 minutos. Ajuda a desinchar.</p></div></div>
<div class="tip">{num(4)}<div><h4>Não se pese no dia 25</h4><p>O corpo fica inchado depois da festa. Espere 3 dias e só então suba na balança.</p></div></div>
</div>""", "", True))
doc("bonus1.html", "Bônus 1 · Ceia de Natal Leve", p)

# =====================================================================
# BÔNUS 2 · LISTA DE COMPRAS COM PREÇOS
# =====================================================================
mes = [("Arroz (de preferência integral)","2 kg",12),("Feijão","2 kg",16),("Lentilha","500 g",8),("Aveia em flocos","1 kg",14),
       ("Flocão de milho (cuscuz)","1 kg",6),("Goma de tapioca","500 g",7),("Macarrão","500 g",5),("Milho de pipoca","500 g",5),
       ("Cacau em pó","100 g",8),("Óleo","1 garrafa",8),("Temperos: colorau, orégano, canela, louro, sal","1 de cada",15),("Chá de camomila ou erva-cidreira","1 caixa",5)]
sem = [("Frango (peito, coxa ou sobrecoxa)","1,5 kg",25),("Carne moída ou acém","500 g",16),("Ovos","1 bandeja (30)",20),("Leite","3 litros",14),
       ("Iogurte natural","1 kg (ou 4 potes)",10),("Pão francês","7 pães",5),("Banana","1 dúzia",7),("Maçã, laranja e mamão","2 kg no total",12),
       ("Tomate, cebola e alho","2 kg no total",14),("Cenoura, abobrinha, chuchu","2 kg no total",12),("Abóbora, batata e batata-doce","2 kg no total",12),
       ("Alface, couve, cheiro-verde","1 maço de cada",8)]
def ptable(rows):
    tr = "".join(f'<tr><td><i class="cb"></i>{e(a)}</td><td>{e(b)}</td><td class="pr">R$ {c}</td><td class="pr"></td></tr>' for a,b,c in rows)
    return f'<table class="buy"><tr><th>O que comprar</th><th>Quanto</th><th>Preço médio</th><th>Paguei</th></tr>{tr}<tr class="tot"><td colspan="2">Total aproximado</td><td class="pr">R$ {sum(r[2] for r in rows)}</td><td></td></tr></table>'
SM, SS = sum(r[2] for r in mes), sum(r[2] for r in sem)
p = []
p.append((cover("BÔNUS 2", "LISTA DE", "COMPRAS", "COM PREÇOS", "O que comprar, quanto comprar e quanto vai gastar", "1435904", "Compra do mês · Compra da semana · Como gastar menos · Controle de gastos"), "p-cover", False))
p.append((f"""<div class="inner"><div class="eyebrow">Comece por aqui</div><h2 class="h2">Quanto custa seguir o guia</h2>
<p class="lead">Tudo foi pensado para 1 pessoa, com coisas de mercado de bairro e feira. Nada de produto caro ou difícil de achar.</p>
<div class="cols3">
<div class="box green" style="text-align:center"><h4>Compra do mês</h4><p style="font-family:'Playfair Display';font-size:30pt;color:var(--green);font-weight:800">R$ {SM}</p><p>Uma vez por mês</p></div>
<div class="box green" style="text-align:center"><h4>Compra da semana</h4><p style="font-family:'Playfair Display';font-size:30pt;color:var(--green);font-weight:800">R$ {SS}</p><p>Toda semana</p></div>
<div class="box cream" style="text-align:center"><h4>No mês todo</h4><p style="font-family:'Playfair Display';font-size:30pt;color:var(--red);font-weight:800">R$ {round((4*SS+SM)/10)*10}</p><p>Perto de uma cesta básica</p></div>
</div>
<h3 class="h3">Como usar as listas</h3>
<div class="tip">{num(1)}<div><h4>Imprima ou abra no celular</h4><p>Leve a lista ao mercado e marque o quadradinho de cada coisa que colocar no carrinho.</p></div></div>
<div class="tip">{num(2)}<div><h4>Anote quanto pagou</h4><p>A última coluna é para você escrever o preço que pagou. Assim você sabe onde está mais barato.</p></div></div>
<div class="tip">{num(3)}<div><h4>Compre só o que está na lista</h4><p>Não pegue nada que não esteja nela. Biscoito e refrigerante "só para ter em casa" são o que mais atrapalha.</p></div></div>
<p class="small mt">Os preços são uma média e mudam de cidade para cidade. Use como base.</p>
</div>""", "", True))
p.append((f'<div class="inner"><div class="eyebrow">Uma vez por mês</div><h2 class="h2">Compra do mês</h2><p class="lead sm">Coisas que duram as 4 semanas.</p>{ptable(mes)}<div class="photo-wide mt" style="background-image:url({img("6544376")})"></div></div>', "", True))
p.append((f'<div class="inner"><div class="eyebrow">Toda semana</div><h2 class="h2">Compra da semana</h2><p class="lead sm">Coisas frescas. Repita toda semana.</p>{ptable(sem)}<div class="photo-wide mt" style="background-image:url({img("1132047")})"></div></div>', "", True))
dicas = [("Vá à feira no fim","Na última hora da feira as frutas e os legumes ficam bem mais baratos."),
 ("Prefira coxa e sobrecoxa","Custam menos que o peito. É só tirar a pele."),
 ("Ovo é a proteína mais barata","Quando a carne estiver cara, troque por ovo. Dois ovos substituem um filé."),
 ("Compre a marca mais barata","Arroz, feijão, aveia e lentilha de marca barata têm o mesmo valor nutritivo."),
 ("Compre fruta da época","Em dezembro: manga, melancia, abacaxi e banana costumam estar baratos."),
 ("Congele","Compre o frango em promoção e congele em porções. Pão francês também congela."),
 ("Não vá ao mercado com fome","Quem compra com fome leva o dobro de besteira."),
 ("Faça o iogurte em casa","1 litro de leite + 1 pote de iogurte natural rende quase 1 litro de iogurte.")]
p.append((f"""<div class="inner"><div class="eyebrow">Economia</div><h2 class="h2">8 jeitos de gastar menos</h2>
{''.join(f'<div class="tip">{num(i+1)}<div><h4>{e(t)}</h4><p>{e(d)}</p></div></div>' for i,(t,d) in enumerate(dicas))}
</div>""", "", True))
troc = [("Peito de frango caro","Coxa, sobrecoxa ou ovo"),("Carne moída cara","Lentilha ou ovo"),("Iogurte de pote","Iogurte feito em casa"),
 ("Fruta fora de época","Banana, laranja ou a fruta mais barata da semana"),("Abobrinha cara","Chuchu"),("Batata-doce cara","Mandioca ou abóbora"),
 ("Couve-flor cara","Abóbora ou chuchu"),("Pão de forma integral","Pão francês sem miolo ou cuscuz")]
rows = "".join(f'<div class="swap"><s>{e(a)}</s><span class="sa">→</span><b>{e(b)}</b></div>' for a,b in troc)
wk = "".join(f'<tr><td>Semana {i}</td><td></td><td></td><td></td></tr>' for i in range(1,5))
p.append((f"""<div class="inner"><div class="eyebrow">Trocas que economizam</div><h2 class="h2">Está caro? Troque</h2>
<div class="swaps">{rows}</div>
<h3 class="h3">Meu controle de gastos</h3>
<table class="wk"><tr><th>Semana</th><th>Compra da semana (R$)</th><th>Extras (R$)</th><th>Total (R$)</th></tr>{wk}
<tr><td>Compra do mês</td><td></td><td></td><td></td></tr><tr><td><b>Total do mês</b></td><td></td><td></td><td></td></tr></table>
</div>""", "", True))
doc("bonus2.html", "Bônus 2 · Lista de Compras com Preços", p)

# =====================================================================
# BÔNUS 3 · PLANO DEPOIS DO NATAL
# =====================================================================
p = []
p.append((cover("BÔNUS 3", "PLANO", "DEPOIS DO", "NATAL", "O caminho de janeiro a março para chegar aos 10 quilos", "1640775", "As 3 fases · Como repetir o cardápio · Balança parada · Tabela de 12 semanas"), "p-cover", False))
bars = [("Dezembro",5.0,"até −5 kg"),("Janeiro",7.5,"−2 a −3 kg"),("Fevereiro",9.0,"−1,5 a −2 kg"),("Março",10.0,"−10 kg")]
bh = "".join(f'<div class="bar"><em>{lab}</em><div class="bar-col"><i style="height:{v*10}%"></i></div><b>{t}</b></div>' for t,v,lab in bars)
p.append((f"""<div class="inner"><div class="eyebrow">O caminho</div><h2 class="h2">Do Natal até os 10 quilos</h2>
<p class="lead">O guia de dezembro foi a primeira parte. Agora você usa o mesmo cardápio e os mesmos treinos, com alguns ajustes, até chegar à meta.</p>
<div class="bars">{bh}</div>
<p class="note">Quanto já perdeu no total, em média, para quem segue o plano. Cada corpo é diferente.</p>
<div class="road mt">
  <div>{num(1)}<h4>Janeiro</h4><p>Repita o cardápio do dia 1 ao dia 24.</p><b>Fase 1</b></div>
  <div>{num(2)}<h4>Fevereiro</h4><p>Repita de novo, com treinos mais fortes.</p><b>Fase 2</b></div>
  <div>{num(3)}<h4>Março</h4><p>Últimos quilos. Atenção às porções.</p><b>Fase 3</b></div>
  <div>{num(4)}<h4>Depois</h4><p>Manutenção: o peso fica.</p><b>Para sempre</b></div>
</div></div>""", "", True))
fases = [
 ("Fase 1 · Janeiro", "Voltar para a rotina", ["Volte para a página do Dia 1 do guia e siga até o Dia 24.", "Nos dias que sobrarem, repita os dias que você mais gostou.", "Treinos: a partir da semana 2 do calendário, com 4 voltas.", "Ande 8 mil passos por dia."], "1640777"),
 ("Fase 2 · Fevereiro", "Acelerar", ["Repita o cardápio mais uma vez, trocando os pratos que enjoou (use as trocas do guia).", "Treinos A, B e C: faça a versão mais difícil de cada exercício.", "Troque o dia de Caminhada por mais um Treino B na semana.", "Ande 10 mil passos por dia."], "1552242"),
 ("Fase 3 · Março", "Os últimos quilos", ["Os últimos quilos são os mais lentos. É normal.", "Confira as porções: 4 colheres de arroz, 1 concha de feijão, óleo bem pouquinho.", "Jantar: prefira sopa, omelete ou salada com ovo.", "Durma 7 a 8 horas. Sono ruim trava o emagrecimento."], "3823039"),
]
for t, sub, items, ph in fases:
    p.append((f"""<div class="band" style="background-image:url({img(ph)})"></div><div class="inner"><div class="eyebrow">{t}</div><h2 class="h2">{sub}</h2>
{''.join(f'<div class="tip">{num(i+1)}<div><p style="font-size:12pt">{e(x)}</p></div></div>' for i,x in enumerate(items))}
<div class="box green mt"><h4>Meta da fase</h4><p>Perder de 1,5 a 3 kg no mês, sem passar fome. Se perder menos, veja a página "A balança parou".</p></div>
</div>""", "", True))
p.append((f"""<div class="inner"><div class="eyebrow">A balança parou</div><h2 class="h2">Ficou 2 semanas sem perder peso?</h2>
<p class="lead">Acontece com todo mundo. Confira esta lista, uma coisa de cada vez:</p>
{''.join(f'<div class="tip">{num(i+1)}<div><h4>{e(a)}</h4><p>{e(b)}</p></div></div>' for i,(a,b) in enumerate([
 ("Porções cresceram?","Com o tempo a colher de arroz vai ficando maior. Volte a medir com a mão."),
 ("Beliscos escondidos","Um pedaço de pão aqui, um biscoito ali. Anote tudo o que comer por 3 dias."),
 ("Pouca água","Volte aos 8 copos. O corpo segura líquido quando bebe pouco."),
 ("Pouco sono","Dormir menos de 6 horas aumenta a fome e trava a balança."),
 ("Treino igual","Troque um dia de caminhada por um Treino B ou aumente uma volta no circuito."),
 ("Olhe a fita métrica","Às vezes a barriga diminui antes do peso. Meça a cintura toda semana.")]))}
</div>""", "", True))
p.append((f"""<div class="inner"><div class="eyebrow">Manutenção</div><h2 class="h2">Chegou na meta. E agora?</h2>
<p class="lead">O mais importante é não voltar a engordar. Faça assim:</p>
<div class="how">
<div>{num(1,'big')}<b>Coma um pouco mais</b><p>Coloque 2 colheres a mais de arroz no almoço e 1 fruta a mais por dia.</p></div>
<div>{num(2,'big')}<b>Continue se mexendo</b><p>Treine 3 vezes por semana e ande todos os dias.</p></div>
<div>{num(3,'big')}<b>Suba na balança toda semana</b><p>Se subir 2 kg, volte ao cardápio do guia por 2 semanas.</p></div>
<div>{num(4,'big')}<b>Regra do 80/20</b><p>Em 8 de cada 10 refeições, coma como no guia. Nas outras 2, coma o que quiser, sem exagero.</p></div>
</div></div>""", "", True))
rows = "".join(f'<tr><td>Semana {i}</td><td></td><td></td><td></td><td></td></tr>' for i in range(1,13))
p.append((f"""<div class="inner"><div class="eyebrow">Acompanhamento</div><h2 class="h2">Minhas 12 semanas</h2>
<p class="lead sm">Suba na balança 1 vez por semana, de manhã, antes de comer.</p>
<table class="wk"><tr><th>Semana</th><th>Data</th><th>Peso (kg)</th><th>Barriga (cm)</th><th>Treinos feitos</th></tr>{rows}</table>
<div class="cols2 mt"><div class="box cream"><h4>Meu peso no Natal</h4><p class="lines">________ kg</p></div><div class="box green"><h4>Minha meta final</h4><p class="lines">________ kg</p></div></div>
</div>""", "", True))
doc("bonus3.html", "Bônus 3 · Plano Depois do Natal", p)
