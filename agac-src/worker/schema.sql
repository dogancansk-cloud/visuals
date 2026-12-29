CREATE TABLE IF NOT EXISTS agac (
  id TEXT PRIMARY KEY,
  ad TEXT NOT NULL,
  dil TEXT NOT NULL DEFAULT 'tr',
  sorular TEXT NOT NULL,      -- [[soru, cevapNo], ...10]; soru: "gece" (4 secenek), "gece:6" ya da {"m":"kendi sorusu","o":["secenek",...]}
  isik TEXT NOT NULL DEFAULT 'renkli',
  yandi INTEGER NOT NULL DEFAULT 0,
  n INTEGER NOT NULL DEFAULT 0, -- her degisiklikte artar
  anahtar TEXT NOT NULL,       -- sahibin anahtarinin sha-256 ozeti
  gizli TEXT NOT NULL,         -- puan jetonunu imzalamak icin
  olustu INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sus (
  agac TEXT NOT NULL,
  i INTEGER NOT NULL,
  ad TEXT NOT NULL,
  sus TEXT NOT NULL,
  x REAL NOT NULL,
  y REAL NOT NULL,
  puan INTEGER NOT NULL,
  mesaj TEXT NOT NULL DEFAULT '',
  jeton TEXT NOT NULL UNIQUE,
  olustu INTEGER NOT NULL,
  cevap TEXT NOT NULL DEFAULT '', -- tahmin edenin 10 cevabi (yalniz sahibi gorur); 29 Aralik 22:30'da eklendi
  PRIMARY KEY (agac, i)
) WITHOUT ROWID;
