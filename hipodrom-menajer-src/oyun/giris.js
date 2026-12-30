// Giriş: oyunun kendisini (ana.js) açar. Açılış yarıda kalırsa sayfadaki durdu() ne yapılacağını söyler.
try { await import('./ana.js'); } catch (e) { console.error(e); window.durdu?.(/WebGL/i.test(String(e && e.message)) ? 'yok' : 'ac'); }
