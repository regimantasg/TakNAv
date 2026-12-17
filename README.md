# TakNav – taktinė navigacija (PWA)

Programėlė veikia Android telefono naršyklėje (Chrome) ir įsidiegia kaip app (Meniu → „Įdiegti programą“ / „Pridėti prie pagrindinio ekrano“). Įdiegta veikia ir be ryšio.

## Įdiegimas Android telefone (GitHub Pages, nemokamai)
1. Susikurk paskyrą github.com → **New repository** → pavadinimas `taknav`, **Public** → Create.
2. Įkelk failus. Paprasčiausia – kompiuteryje atidaryk adresą `https://github.com/<vardas>/taknav/upload/main`
   (arba tuščio repo puslapyje spausk nuorodą **„uploading an existing file“**). Išarchyvuok .zip, nutempk visus 7 failus (ne patį .zip) → **Commit changes**.
3. **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, aplankas `/ (root)` → **Save**. Po 1–2 min. adresas: `https://<vardas>.github.io/taknav/`.
4. Telefone atidaryk adresą **Chrome** naršyklėje → ⋮ → **Įdiegti programą** (arba „Pridėti prie pagrindinio ekrano“). Atsiras TakNav ikona.
5. Pirmą kartą paleidus leisk **vietos** prieigą ir telefono nustatymuose įjunk **tikslią vietą**.
6. Kol yra ryšys, per Sluoksniai → Atsisiųsti išsisaugok rajoną. Toliau programa veikia ir be ryšio.

Atnaujinimas: įkelk naujus failus į tą patį repo – telefone nauja versija atsiras po 1–2 paleidimų.
Taškai, maršrutai ir nuotraukos lieka tik telefone; repo yra tik programos kodas.

Svarbu: GPS veikia, kol programa atidaryta ekrane. Įjungus GPS ekranas nebeužgęsta, bet užrakinus telefoną ar perjungus kitą programą vieta nebeatnaujinama.

### iPhone (iOS)
Atidaryk adresą **Safari** naršyklėje → **Bendrinti** (kvadratas su rodykle) → **Į pradžios ekraną** (Add to Home Screen) → **Pridėti**. Paleisk iš ikonos ir leisk vietą („Leisti naudojant programą“), o įjungus GPS – ir judesio/orientacijos jutiklius (kompasui).
Ribojimai iPhone: nėra vibracijos priėjus tašką; ekrano neužgesimas gali neveikti senesnėse iOS versijose; failai (GPX, eksportai) išsaugomi į programą „Failai“.

### Kiti variantai
- **Synology**: Web Station + savo domenas (DDNS) su Let's Encrypt sertifikatu, failus į `web/taknav/`. Reikia HTTPS – be jo GPS ir įdiegimas neveiks.
- **Tikras APK**: kai programa jau pasiekiama per HTTPS, pwabuilder.com įvesk jos adresą → *Package for stores* → Android → atsisiųsk APK ir įdiek (leisk diegti iš nežinomų šaltinių).

## Skyrius, būrys ir aliarmas
Nustatymai → **Skyrius ir būrys**: atskirai surašyk skyriaus ir būrio kontaktus (eilės tvarka, galima pasirinkti iš telefono kontaktų) ir jų **susirinkimo vietas** – MGRS arba WGS84 koordinatėmis (pvz. `54.68720, 25.27970` arba `54°41′14″N 25°16′47″E`), žemėlapyje arba pagal GPS. Rodomos abiem formatais.
Raudonas varpelis dešinėje → pasirink **Skyrius** arba **Būrys** → skambinimo grandinė. Susirinkimo vietos žemėlapyje **paslėptos**: kad jas įjungtum, **palaikyk vėliavėlės mygtuką 4 s** (mygtukas prisipildo žaliai). Tada vėliavėlė → **susirinkimo vieta** su azimutu ir atstumu nuo tavęs. Išjungti – vėl palaikyk 4 s arba meniu „Paslėpti“; uždarius programėlę vietos vėl paslepiamos. Aliarmo metu rodomas pirmas – **Skambinti** arba **SMS**; jei **Neatsiliepė**, rodomas kitas, jei **Atsiliepė** – grandinė perduota. Vardai ir numeriai saugomi tik telefone, niekur nesiunčiami ir neįeina į eksporto failus.

## Nuolaidos
Geltonas pinigėlio mygtukas dešinėje → **Nuolaidos**: įrašyk pavadinimą (pvz. „AIC 10%“), aprašymą ir kodą – kaip tekstą, brūkšninį kodą (Code128 arba EAN-13) arba kortelės nuotrauką. Kasoje parodai ekraną. Saugoma tik telefone.

### Bendras nuolaidų sąrašas (tvarko administratorius)
Repo faile `nuolaidos.json` surašytos nuolaidos rodomos visiems skiltyje **Bendros nuolaidos** (atsinaujina atidarius programėlę su internetu, be ryšio rodoma paskutinė versija). Redaguok failą GitHub (pieštuko ženklas → Commit changes). Formatas:

```json
{
  "atnaujinta": "2026-12-01",
  "nuolaidos": [
    { "pavadinimas": "AIC 10%", "aprasymas": "Parodyti šaulio pažymėjimą", "kodas": "SAULYS10", "tipas": "code128" },
    { "pavadinimas": "Parduotuvė X", "kodas": "4006381333931", "tipas": "ean13" },
    { "pavadinimas": "Kavinė Y -15%", "tipas": "nuotrauka", "nuotrauka": "nuolaidos/kavine-y.jpg" }
  ]
}
```
`tipas`: `tekstas`, `code128`, `ean13` arba `nuotrauka` (paveikslėlis įkeltas į tą patį repo). Tarp įrašų – kableliai, paskutinis be kablelio. Patogiausia: susikurk nuolaidą programėlėje → **Kopijuoti bendram sąrašui (JSON)** → įklijuok į failą.
⚠ Repo viešas – kas žino adresą, mato ir šį failą.

## TacMed
Viršuje esantis širdies mygtukas atidaro **TacMed** – taktinės pagalbos lauke (TFC) atmintinę pagal MARCH PAWS: kiekvienas etapas su veiksmais, kritiniais žingsniais (K) ir nuorodomis į JTS video bei įgūdžių korteles (nuorodos veikia tik su internetu, pati atmintinė – ir be jo). „← TakNav“ grąžina į žemėlapį.

## Nebylieji ženklai
Mėlynas rankos mygtukas dešinėje kolonoje atidaro negarsinio valdymo signalų atmintinę (62 ženklai, iš mokomosios medžiagos 5–21 psl.): paieška, grupės, „Naudojimo taisyklės“, paspaudus – didelis paveikslėlis su aprašu, perjungimas brūkštelėjus. Veikia be interneto.
Į GitHub įkelk `zenklai.html` ir 62 paveikslėlius `nz-*.jpg` (šalia index.html).

## Išgyvenimas
Rudas mygtukas su namu ir liepsna (po ranka) – atmintinė, kaip išgyventi bute be šildymo, vandens ir elektros: šiluma, vanduo, sanitarija, virtuvė, šviesa ir ryšys, drėgmė, bendruomenė. Turi paiešką, veikia be interneto. Failas `isgyvenimas.html`.

## Miškų kvartalai ir ORT10LT
Sluoksniuose: „Miškų kvartalai ir sklypai“ – Valstybinės miškų tarnybos kadastro ribos (geoportal.lt), permatomai virš žemėlapio, matosi priartinus. Bazinis žemėlapis „ORT10LT ortofoto (Lietuva)“ – Nacionalinės žemės tarnybos ortofoto. Abu galima atsisiųsti offline kartu su matomu plotu.

## Pririšti žemėlapiai
Kiekvienas pririštas žemėlapis išsaugomas automatiškai (Sluoksniai → **Mano žemėlapiai** arba pririšimo lange). Ten galima pervadinti, atidaryti, ištrinti ir **⇩ eksportuoti** – failas `.taknav.json` turi nuotrauką ir pririšimą. Taip žemėlapį pririši kompiuteryje, o telefone **Įkelti failą**.

## Kompiuteryje
Galima tiesiog atidaryti `index.html`. Tokiu atveju OpenStreetMap ir OpenTopoMap plytelių neduoda (reikalauja Referer antraštės), todėl automatiškai naudojamas Esri palydovinis. Kad veiktų visi šaltiniai, paleisk aplanke `python -m http.server 8000` ir atidaryk http://localhost:8000.

## Naudojimas trumpai
1. **Taktinis** → nufotografuok žemėlapį → priartink ir bakstelėk 3–4 tinklelio sankirtas (kampuose), įvesk MGRS (pvz. `35U LA 86 62`, toliau užtenka `90 62`). 5-as taškas parodo kiekvieno taško patikros paklaidą. **Pririšti**.
2. **+ Taškas** → MGRS, azimutas + atstumas, **Žemėlapyje** (bakstelėk vietą arba nutaikyk kryžiuką) arba **Mano vieta** (dabartinė GPS vieta).
3. **Maršrutas** → bakstelėjimai žemėlapyje prideda taškus. Bakstelėjus ant linijos įterpiamas tarpinis taškas (T1, T2… persinumeruoja), jį galima tempti. Apačioje – azimutas, atgalinis azimutas, atstumas, suma.
   - **S** (mėlynas) – startas, **vėliavėlė** – finišas. Taško kortelėje: **→ Maršruto taškas** / **→ Tarpinis**.
   - **Palaikius** pirštą ant bet kurio taško – pervadinimas (ten pat ir ištrynimas). Bakstelėjus eilutę lentelėje – taško kortelė su „Ištrinti“.
   - **+ Alternatyva** – laikina tiesi atkarpa tarp S, F, maršruto taškų, išsaugotų taškų ar tavo vietos (violetinė punktyrinė).
   - **Išsaugoti maršrutą** – su pavadinimu ir datos štampu; **Mano maršrutai** – atidaryti, ištrinti, ⇩ eksportuoti į failą, įkelti failą.
   - **Aukščiai**: prie taškų ir maršruto atkarpų rodomas aukštis, pakilimas ↗ ir nusileidimas ↘; maršruto linija tamsėja į kalną ir šviesėja nuo kalno (Sluoksniai → Aukščiai ir šlaitų spalvinimas). Duomenys – Mapzen/AWS Terrain Tiles, ~30 m tikslumu.
   - **⇩ GPX laikrodžiui** – maršrutas Garmin ir kitiems įrenginiams (taškai S, T, M, F ir trasa).
4. **GPS** (žalias taškas): rodyklė rodo judėjimo kryptį (stovint – pagal kompasą). Viršuje – azimutas ir atstumas iki kito maršruto taško; priėjus taškas pasikeičia automatiškai.
5. Jungiklis **m / ž.p.** perskaičiuoja atstumus; žingsnių porų skaičius 100 m – Nustatymuose.
6. Nustatymuose pasirink azimuto atskaitą: tinklelio (transportyras), magnetinis (įvesk deklinaciją iš žemėlapio paraštės) ar tikrasis.
7. Sluoksniai → bazinis žemėlapis įjungti/išjungti, taktinio neskaidrumas, MGRS tinklelis, **Atsisiųsti matomą** – plytelės offline.

Duomenys saugomi tik telefone (IndexedDB). Atsarginė kopija: Nustatymai → Eksportuoti.

## Garmin laikrodis (pvz. Fenix 7)
1. Maršruto skiltyje spausk **⇩ GPX laikrodžiui** (arba Mano maršrutai → GPX).
2. Įkelk: connect.garmin.com → Treniruotės ir planavimas → Trasos (Courses) → Importuoti, ir nusiųsk į laikrodį; arba laikrodį laidu prijunk prie kompiuterio ir GPX įkelk į aplanką `GARMIN/NewFiles`.
3. Laikrodyje: Navigacija → Trasos → pasirink → Važiuoti/Eiti. Rodomas atstumas ir kryptis iki kito taško.
4. Kad sutaptų su TakNav: koordinačių formatas MGRS, šiaurės atskaita – tinklelio arba magnetinė (kaip TakNav nustatymuose), atstumai metrais.
