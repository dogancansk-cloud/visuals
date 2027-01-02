-- Yalnız toplamlar. tur: gun (03-14) · yil (1991) · sehir (Lizbon) · cins (Akrep|k, Akrep|e). Satırlar ada göre sıralı durur, geliş sırası tutulmaz.
CREATE TABLE IF NOT EXISTS toplam (tur TEXT NOT NULL, ad TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tur, ad)) WITHOUT ROWID;
