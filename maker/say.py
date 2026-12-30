# Turns a script line into the sound codes the Kokoro voice was trained on (misaki), not raw espeak ones.
import re,espeakng_loader,warnings
warnings.filterwarnings('ignore')
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path())
try:EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
except AttributeError:pass
from misaki import en,espeak
G={b:en.G2P(trf=False,british=b,fallback=espeak.EspeakFallback(british=b)) for b in (False,True)}
# Words the dictionary gets wrong. Add one here when a word sounds odd: word -> (American, British or None).
FIX={'illegal':('ɪlˈiɡᵊl','ɪlˈiːɡᵊl'),'ninety':('nˈInti',None),'psst':('psst','psst')}
def phon(text,gb=False):
    t=text.replace('…','...').replace('—',', ')
    def f(m):
        w=m[0];v=FIX.get(w.lower());v=v and v[gb];return f'[{w}](/{v}/)' if v else w
    p,toks=G[gb](re.sub(r"[A-Za-z']+",f,t))
    p=re.sub(r'mˌi(?=[.!?]|$)','mˈi',p)   # "Except me." lands on ME
    return p.replace('❓',''),[k.text for k in toks if not k.phonemes and re.search(r'\w',k.text)]
