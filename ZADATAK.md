# Primer testa 2 – Kursevi

**Ukupno:** 25 poena (5 zahteva × 5 poena) · **Vreme za rad (naša procena):** 60 minuta

## Opis aplikacije

Kursevi su delimično gotova Next.js aplikacija sa PostgreSQL bazom, koja radi u Docker-u. Trenutno radi deo sa **nastavnicima**: postoji tabela `teachers` (sa migracijom i početnim podacima – tri nastavnika), ruta `GET /api/teachers` i početna stranica, koja prikazuje nastavnike i link ka stranici sa kursevima. Stranica `/kursevi` postoji, ali za sada prikazuje samo naslov.

Vaš zadatak je da aplikaciji dodate **kurseve** – sa pregledom, filtriranjem po nastavniku i dodavanjem novog kursa.

## Projekat

- Sve komande se pokreću iz root direktorijuma projekta.
- Mesta za dopunu su u fajlovima označena komentarom `ZAHTEV n`. Novi fajlovi se prave na putanjama navedenim u zahtevima.
- Imena (projekat, image, kontejneri, mreža, volumen, baza) su već zadata u fajlovima i ne menjaju se.
- Korisnik, lozinka i ime baze su u `env/database.env`, a adresa baze i adresa servera (`API_URL`) u `env/web.env`.

## Zahtevi

### Zahtev 1 – Dockerfile i .dockerignore (5 poena)

Dopuniti `Dockerfile` na mestima označenim komentarima.

- Radni folder u image-u je `/app` i postavlja se pre kopiranja bilo kojih fajlova.
- Ostatak projekta se kopira tek posle instalacije paketa.
- Dokumentovati da aplikacija radi na portu **3000**.

U root-u aplikacije napraviti fajl `.dockerignore`, koji iz kopiranja u image isključuje bar `node_modules` i `.next`.

Image se pravi pod imenom `kursevi-web`.

### Zahtev 2 – compose.yaml (5 poena)

Dopuniti servis `web` i mrežu u `compose.yaml`, na mestima označenim komentarima.

- Servis `web` koristi promenljive iz `./env/web.env`.
- Servis `web` je povezan na mrežu `kursevi-mreza`. Kod projekta se mapira u `/app`, a `/app/node_modules` i `/app/.next` ostaju iz image-a (anonimni volumeni).
- Mreža `kursevi-mreza` na dnu fajla dobija eksplicitno ime `kursevi-mreza`, da Docker ne doda ime projekta ispred.

### Zahtev 3 – Šema i migracija (5 poena)

U `src/db/schema.ts` dodati tabelu `courses`. Svaki kurs drži jedan nastavnik.

| Polje u kodu | Kolona u bazi | Tip i pravila |
|---|---|---|
| `id` | `id` | uuid, primarni ključ, generiše se automatski |
| `title` | `title` | tekst do 200 znakova, obavezan |
| `espb` | `espb` | ceo broj, obavezan |
| `active` | `active` | logička vrednost, podrazumevano `true`, obavezna |
| `teacherId` | `teacher_id` | uuid, spoljni ključ ka `teachers.id`, obavezan |
| `createdAt` | `created_at` | datum i vreme, podrazumevano trenutno vreme |

Za novu tabelu generisati i primeniti migraciju. Migracija se pokreće **u kontejneru aplikacije**.

### Zahtev 4 – Ruta na backend-u i frontend-u (5 poena)

**Backend** – u `src/app/api/courses/route.ts`:

- `GET /api/courses` vraća kurseve kao JSON niz, sortiran po naslovu. Svaki element ima polja `id`, `title`, `espb`, `active` i `teacher`, gde je `teacher` **ime** nastavnika. Ako adresa sadrži parametar `teacherId` (npr. `/api/courses?teacherId=…`), vraćaju se samo kursevi tog nastavnika.
- `POST /api/courses` prima `{ title, espb, teacherId }` i upisuje nov kurs. Ako je naslov prazan, ESPB nije pozitivan ceo broj ili nastavnik nije zadat, odgovor je **400**. Uspešan upis vraća **201** sa novim kursom.

**Frontend** – stranica `/kursevi` (`src/app/kursevi/page.tsx`) učitava kurseve sa `GET /api/courses` i prikazuje ih. Adresa servera se uzima iz promenljive `API_URL`, a podaci se ne keširaju.

### Zahtev 5 – Komponenta i props (5 poena)

Napraviti komponentu `CourseCard` (`src/components/CourseCard.tsx`) koja prima props `title`, `espb`, `teacher` i `active`. Komponenta prikazuje naslov kursa, ime nastavnika i broj bodova u obliku `<espb> ESPB` (npr. `6 ESPB`). Oznaka **Neaktivan** se prikazuje samo kada kurs nije aktivan.

Stranica `/kursevi` prikazuje svaki kurs ovom komponentom.

## Pokretanje i podaci za proveru

- Aplikacija se pokreće Docker Compose-om iz root-a aplikacije (posle zahteva 1 i 2). Posle prvog pokretanja u kontejneru aplikacije izvršiti npm skripte `db:migrate` i `db:seed` – one pripremaju postojeći deo (nastavnike). Posle zahteva 3 skripta `db:migrate` se pokreće ponovo.
- Posle zahteva 4 dodati dva kursa i jedan od njih označiti kao neaktivan:

```bash
curl -X POST localhost:3000/api/courses -H "Content-Type: application/json" -d '{"title":"Internet tehnologije","espb":6,"teacherId":"00000000-0000-0000-0000-000000000f01"}'
curl -X POST localhost:3000/api/courses -H "Content-Type: application/json" -d '{"title":"Baze podataka","espb":6,"teacherId":"00000000-0000-0000-0000-000000000f02"}'
docker exec kursevi-baza psql -U student -d kursevi -c "UPDATE courses SET active = false WHERE title = 'Baze podataka';"
```

Id-jevi nastavnika: dr Ana Petrović `…0f01`, dr Marko Jovanović `…0f02`, dr Jelena Ilić `…0f03`.

## Ocenjivanje

U trenutku provere aplikacija mora da radi u Docker-u: oba kontejnera pokrenuta, baza zdrava. Provera se pokreće iz root-a aplikacije:

```bash
chmod +x provera.sh
sudo ./provera.sh <username>
```

Skripta za svaki zahtev ispisuje ostvareni deo (`1.00 / 1.00` = svih 5 poena).
