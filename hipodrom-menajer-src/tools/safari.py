# Oyunu WebKit motorunda (Safari'nin çekirdeği) açar: xvfb-run -a python3 tools/safari.py <adres> <çıktı.png> <en> <boy> "js1@@js2@@..."  (js'ler arası 2 sn)
import sys, gi, json, time
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import Gtk, WebKit2, GLib
adres, cik, en, boy = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); JS = sys.argv[5].split('@@') if len(sys.argv) > 5 else []
w = Gtk.Window(); w.set_default_size(en, boy); ucm = WebKit2.UserContentManager(); v = WebKit2.WebView.new_with_user_content_manager(ucm); s = v.get_settings(); s.set_enable_webgl(True); s.set_enable_developer_extras(True); s.set_enable_write_console_messages_to_stdout(True); s.set_media_playback_requires_user_gesture(False); s.set_hardware_acceleration_policy(WebKit2.HardwareAccelerationPolicy.ALWAYS); s.set_enable_webaudio(True)
ucm.add_script(WebKit2.UserScript.new("window.__h=[];addEventListener('error',e=>__h.push('HATA '+e.message+' '+(e.filename||'')+':'+e.lineno));addEventListener('unhandledrejection',e=>__h.push('SÖZ '+(e.reason&&e.reason.stack||e.reason)));", WebKit2.UserContentInjectedFrames.TOP_FRAME, WebKit2.UserScriptInjectionTime.START, None, None))
w.add(v); w.show_all(); t0 = time.time(); durum = {'i': -1, 'hazir': 0}
def kosu(js, cb): v.evaluate_javascript(js, -1, None, None, None, cb, None)
def al(o, r):
    try: q = v.evaluate_javascript_finish(r); return q.to_string()
    except Exception as e: return 'JS HATASI ' + str(e)
def bak():
    def c(o, r, _):
        a = al(o, r)
        if a.startswith('1'): print('hazır %.0f sn' % (time.time() - t0), a[1:]); siradaki()
        elif time.time() - t0 > 240: print('HAZIR OLMADI', a); bitir()
        else: GLib.timeout_add(1000, bak)
    kosu("(window.hazir?'1':'0')+' '+(window.__h||[]).join(' | ')", c); return False
def siradaki():
    durum['i'] += 1
    if durum['i'] >= len(JS): kosu("(window.__h||[]).join(' | ')||'hata yok'", lambda o, r, _: (print('SON:', al(o, r)), cek())); return False
    kosu(JS[durum['i']], lambda o, r, _: (print('js>', al(o, r)[:600]), GLib.timeout_add(2000, siradaki))); return False
def cek(): v.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, lambda o, r, _: (v.get_snapshot_finish(r).write_to_png(cik), bitir()), None)
def bitir(): Gtk.main_quit()
v.load_uri(adres); GLib.timeout_add(2000, bak); GLib.timeout_add_seconds(420, lambda: (print('SÜRE'), bitir())); Gtk.main()
