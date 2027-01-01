const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let en=false,theme='dark'
const features=[
['M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5','Pravidelné připomínky','Recurring reminders','Každý pracovní den, jednou za dva týdny nebo poslední pátek v měsíci. Nastav si vlastní rytmus.','Choose weekdays, every other week or the last Friday of each month. Set your own schedule.'],
['M9 2h6m-3 0v4m7 1 2-2M12 14l3-4M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0','Rychlá minutka','Quick timer','Čaj, přestávka nebo těstoviny? Klikni pravým tlačítkem na zvonek u hodin a nastav odpočet.','Brewing tea or taking a break? Right-click the bell by the clock to start a countdown.'],
['M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0','Obrázky a zvuky','Pictures and sounds','Přidej fotku ze souboru nebo ze schránky. Zvuk může zaznít jednou, třikrát nebo až do potvrzení.','Add an image from a file or your clipboard. Play a sound once, three times or until you respond.'],
['M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0','Náhled u hodin','Tray preview','Najeď na zvonek a uvidíš tři nejbližší úlohy. Dvojklikem můžeš kteroukoliv rovnou upravit.','Hover over the bell to see the next three reminders. Double-click one to edit it.'],
['M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2','Historie na 30 dní','30-day history','Smazal jsi úlohu omylem? V Historii ji můžeš vrátit zpátky do plánu.','Accidentally deleted a reminder? Restore it to your schedule from History.'],
['M12 2l9 4v6q0 6-9 10Q3 18 3 12V6zM8 12l3 3 5-6','Automatické zálohy','Automatic backups','Program uchovává sedm denních záloh na počítači. Pro přesun na jiný počítač využij export do ZIP.','Seven daily backups stay on your computer. Export a ZIP file to move your reminders to another PC.']]
const steps=[
['Stáhni soubor EXE z GitHubu a ulož ho do vlastní složky, třeba v Dokumentech.','Download the EXE from GitHub and save it in its own folder, for example in Documents.'],
['Spusť Připomínač a klikni na + Přidat. Vyplň název, datum a čas.','Open Reminder and click + Add. Enter a title, date and time.'],
['Vyber zvuk, případně opakování, a klikni na Uložit.','Choose a sound, set up any repeats and click Save.'],
['Okno můžeš skrýt do lišty. Aby program upozornil včas, nech ho běžet a počítač zapnutý.','Hide the window in the tray. Keep the app running and your PC awake for on-time alerts.']]
const terms=[
['Připomínač můžeš zdarma používat doma i ve firmě bez časového omezení. Všechny funkce jsou dostupné i bez příspěvku.','You may use Reminder free of charge at home or at work without a time limit. All features are available without a contribution.'],
['Nezměněný program včetně této licence můžeš bezplatně šířit i na softwarových portálech. K prodeji programu potřebuješ souhlas autora.','You may share the unmodified program with this license free of charge, including on software download sites. Selling the program requires the author’s permission.'],
['Bez předchozího písemného souhlasu autora není dovoleno program upravovat, distribuovat jeho pozměněné verze, odstraňovat označení autorství ani vydávat program nebo jeho části za vlastní dílo. Výjimkou jsou případy povolené zákonem.','Without prior written permission from the author, you may not modify the program, distribute modified versions, remove authorship credits or claim the program or any part of it as your own work. Exceptions permitted by law apply.'],
['Součásti třetích stran mají vlastní licence. Tato licence neomezuje práva, která ti zaručuje zákon.','Third-party components have their own licenses. This license does not limit your statutory rights.']]
function showTheme(t){
 theme=t
 for(const b of all('[data-theme]'))b.setAttribute('aria-pressed',String(b.dataset.theme===t))
 for(const img of all('#screen,#large')){
 img.src='assets/'+(en?'en':'cs')+t+'main.png'
 img.alt=(en?'Reminder preview, ':'Náhled Připomínače, ')+$('[data-theme="'+t+'"]').textContent
 img.classList.toggle('glass',t==='light')
 }
}
function render(){
 document.documentElement.lang=en?'en':'cs'
 document.title=en?'Reminder for Windows':'Připomínač pro Windows'
 all('[data-en]').forEach(x=>{x.dataset.cs??=x.textContent;x.textContent=en?x.dataset.en:x.dataset.cs})
 $('#cards').innerHTML=features.map(([d,c,e,s,t])=>'<article><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg><h3>'+(en?e:c)+'</h3><p>'+(en?t:s)+'</p></article>').join('')
 $('#steps').innerHTML=steps.map(s=>'<li>'+s[+en]+'</li>').join('')
 $('#terms').innerHTML=terms.map(s=>'<p>'+s[+en]+'</p>').join('')
 showTheme(theme)
}
$('#lang').onclick=()=>{en=!en;render()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#links').classList.toggle('show'))
$('#links').onclick=()=>{$('#links').classList.remove('show');$('#menu').setAttribute('aria-expanded','false')}
all('[data-theme]').forEach(b=>b.onclick=()=>showTheme(b.dataset.theme))
all('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal())
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d||e.target.matches('.x'))d.close()})
render()
