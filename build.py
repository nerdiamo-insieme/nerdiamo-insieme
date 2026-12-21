# Rigenera le pagine HTML, la sitemap e robots.txt:  python3 build.py
import os,json,glob,html,markdown
SITO=os.environ.get("URL") or "https://nerdiamo-insieme.netlify.app"  # Netlify imposta URL da solo
def leggi(k):
    out=[]
    for p in glob.glob(f"content/{k}/*.json"):
        x=json.load(open(p,encoding="utf-8")); x["id"]=os.path.basename(p)[:-5]
        x["corpo"]=markdown.markdown(x.get("corpo",""))
        if x.get("img"): x["img"]=x["img"].lstrip("/")
        out.append(x)
    return sorted(out,key=lambda x:x["data"],reverse=True)
D={k:leggi(k) for k in("articoli","recensioni")}
for k in("trailer","uscite"): D[k]=json.load(open(f"content/{k}.json",encoding="utf-8"))["voci"]
for x in D["articoli"]: x.setdefault("viste",0)
open("assets/data.js","w",encoding="utf-8").write("// Generato da build.py: modifica i file in content/\nconst DATI="+json.dumps(D,ensure_ascii=False)+";")
NOME="Nerdiamo Insieme"
pagine={"index":("home","News anime, cinema e gaming"),"recensioni":("recensioni","Recensioni"),
"trailer":("trailer","Trailer e video"),"calendario":("calendario","Calendario uscite"),"community":("community","Community"),
"chi-siamo":("chi-siamo","Chi siamo"),"collaborazioni":("collaborazioni","Collaborazioni"),"contatti":("contatti","Contatti"),
"privacy":("privacy","Privacy Policy"),"cookie":("cookie","Cookie Policy"),"cerca":("cerca","Cerca"),"404":("lost","Pagina non trovata")}
for c in ["Anime","Cinema","Serie TV","Gaming","Marvel","DC","PlayStation","Xbox","Nintendo","PC Gaming"]:
    pagine[c.lower().replace(" ","-")]=("cat",c)
info={}
for k,pre,tipo in(("articoli","a-","articolo"),("recensioni","r-","recensione")):
    for x in D[k]:
        pagine[pre+x["id"]]=(tipo,x["titolo"]); info[pre+x["id"]]=x
for p in glob.glob("a-*.html")+glob.glob("r-*.html"): os.remove(p)
for f,(tipo,t) in pagine.items():
    x=info.get(f,{}); t=html.escape(t)
    titolo=f"{t} | {NOME}"; desc=f"{t}: news, recensioni e uscite su anime, cinema e gaming da {NOME}."
    extra='<base href="/">' if f=="404" else f'<link rel="canonical" href="{SITO}/{f}.html">'
    if x.get("estratto") or x.get("giudizio"): desc=html.escape(x.get("estratto") or x["giudizio"])
    foto=SITO+"/"+(x.get("img") or "assets/og.png")
    open(f+".html","w",encoding="utf-8").write(f'''<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">{extra}
<title>{titolo}</title><meta name="description" content="{desc}">
<meta property="og:type" content="website"><meta property="og:title" content="{titolo}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{foto}"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#c9a23a"><link rel="apple-touch-icon" href="assets/icon-192.png"><link rel="icon" href="assets/logo.png"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Figtree:wght@400;600;700&display=swap"><link rel="stylesheet" href="assets/style.css"></head>
<body data-page="{tipo}" data-cat="{t}" data-id="{x.get("id","")}"><noscript>Attiva JavaScript per vedere il sito.</noscript>
<script src="assets/config.js"></script><script src="assets/data.js"></script><script src="assets/app.js"></script></body></html>''')
urls="".join(f"<url><loc>{SITO}/{f}.html</loc></url>" for f in pagine if f not in("404","cerca"))
open("sitemap.xml","w").write(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>')
open("robots.txt","w").write(f"User-agent: *\nAllow: /\nSitemap: {SITO}/sitemap.xml\n")
