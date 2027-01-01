# Model havrana (pro Astru)

Havran sedí hrobníkovi na levém rameni a na povel hráče střemhlav útočí. Hra si model načte sama, stačí nahrát soubor `navrh/modely/havran.glb`. Dokud tam není, kreslí se náhradní díly (`navrh/havranObraz.js`).

## Podoba
- Havran, ne vrána: větší tělo, silný zobák s prohnutým hřbetem, klínovitý ocas, rozježené peří na hrdle.
- Opotřebovaný a starý, ladí s hrobníkem. Peří černé s chladným modrým leskem, v základní barvě tmavě modrošedé (kolem `#1b2130` až `#2c3549`). Čistě černá ve hře splyne s podlahou.
- Obrys musí být čitelný shora z výšky: rozevřené prstové letky, klín ocasu.
- Oči tmavé s drobným odleskem, nesvítí.

## Soubor
- GLB s jednou sítí, jednou kostrou a jedním materiálem (základní barva, volitelně normálová mapa). Obrázky webp nebo jpg, nejvýš 1024 × 1024.
- Do 8 tisíc trojúhelníků, soubor kolem 1 MB. Zmenšit jde přes `nastroje/modely_zmensi.mjs`.
- Metry, dopředu +Z, nahoru +Y, drápy na Y = 0, tělo na středu. V základní póze 66 cm od zobáku ke konci ocasu. Hra si délku podle osy Z dorovná, základní póza proto musí mířit podél Z.
- Pohyb kostí jen rotací a posunem, bez změny měřítka. Kořen se ve smyčce nesmí posouvat, dráhu letu řídí hra.
- Nejvýš 30 kostí. Křídlo aspoň tři: rameno, zápěstí, letky.

## Klipy (přesně tyto názvy)
| Klip | Délka | Co se děje | Kdy |
|---|---|---|---|
| `Idle` | 3 až 4 s, smyčka | sedí, trhaně otáčí hlavu, načechrá peří | na rameni |
| `Fly` | 0,4 až 0,5 s, smyčka | jedno silné mávnutí, drápy u těla | vzlet, kroužení, návrat |
| `Dive` | 0,3 s, jednou | složí křídla dozadu, zobák dopředu, poslední snímek drží | střemhlavý let |
| `Attack` | 0,35 s, smyčka | křídla vyletí nahoru, drápy dopředu, dvě klovnutí | zásah a hostina na zemi |
| `Land` | 0,3 s, jednou | roztáhne křídla, zabrzdí, složí je | dosednutí na rameno |

## Kontrola
V prohlížeči po načtení hry: `A.hao.predem()` nesmí skončit chybou. Ve stromu naučit uzel Raven a v boji stisknout G (ovladač pravá páčka).
