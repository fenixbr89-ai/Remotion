import numpy as np, wave
SR=44100; BPM=118; BEAT=60/BPM; DUR=35.2
N=int(SR*DUR); mix=np.zeros(N)
t_all=np.arange(N)/SR
def add(sig,start,gain=1.0):
    i=int(start*SR); j=min(N,i+len(sig))
    if i<N: mix[i:j]+=sig[:j-i]*gain
def env(n,a=0.005,d=0.2,sus=0.0):
    t=np.arange(n)/SR; e=np.minimum(1,t/a)*np.exp(-t/d); return e
def kick():
    n=int(0.35*SR); t=np.arange(n)/SR
    f=50+120*np.exp(-t*30); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*9)
def clap():
    n=int(0.25*SR); t=np.arange(n)/SR
    nz=np.random.RandomState(1).randn(n)
    # band-ish: simple highpass by diff
    nz=np.diff(np.concatenate([[0],nz]))
    e=np.exp(-t*18)*(1+0.6*np.exp(-((t-0.012)*400)**2))
    return nz*e*0.5
def hat(open_=False):
    n=int((0.18 if open_ else 0.05)*SR); t=np.arange(n)/SR
    nz=np.random.RandomState(2).randn(n); nz=np.diff(np.concatenate([[0],np.diff(np.concatenate([[0],nz]))]))
    return nz*np.exp(-t*(18 if open_ else 70))*0.25
def note(freq,dur,kind='saw',d=0.4):
    n=int(dur*SR); t=np.arange(n)/SR
    if kind=='saw':
        s=sum(np.sin(2*np.pi*freq*k*t)/k for k in range(1,9))
    elif kind=='pluck':
        s=np.sin(2*np.pi*freq*t)+0.5*np.sin(2*np.pi*2*freq*t)+0.25*np.sin(2*np.pi*3*freq*t)
    else:
        s=np.sin(2*np.pi*freq*t)+0.3*np.sin(2*np.pi*2*freq*t)
    a=np.minimum(1,t/0.01); r=np.minimum(1,(dur-t)/0.05).clip(0,1)
    return s*a*r*np.exp(-t/d)
def hz(m): return 440*2**((m-69)/12)
# C G Am F  (midi roots)
prog=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])]
BAR=4*BEAT
nbars=int(DUR/BAR)+1
mel=[72,76,79,76, 74,79,83,79, 76,81,84,81, 77,81,84,81]
for b in range(nbars):
    t0=b*BAR; root,ch=prog[b%4]
    intro = b<1; outro = t0>DUR-2.5
    for k in range(4):
        tb=t0+k*BEAT
        if not intro: add(kick(),tb,0.9)
        if k in (1,3) and not intro: add(clap(),tb,0.55)
        for h in range(2):
            add(hat(open_=(h==1 and k==3)),tb+h*BEAT/2,0.5 if not intro else 0.3)
        # bass 8ths
        if not intro:
            for h in range(2):
                add(note(hz(root),BEAT/2*0.9,'sine',0.25),tb+h*BEAT/2,0.55)
    # pad chord
    for m in ch:
        add(note(hz(m),BAR,'saw',1.6),t0,0.045)
    # pluck arp (16ths)
    arp=mel[(b%4)*4:(b%4)*4+4]
    for s16 in range(16):
        m=arp[s16%4] if s16%2==0 else ch[(s16//2)%3]+12
        add(note(hz(m),BEAT/4*0.95,'pluck',0.12),t0+s16*BEAT/4,0.11)
# simple lowpass on full mix (one-pole) to soften
y=np.zeros_like(mix); a=0.35
for i in range(1,N): y[i]=y[i-1]+a*(mix[i]-y[i-1])
mix=0.6*y+0.4*mix
# fade in/out
fi=int(0.3*SR); fo=int(1.8*SR)
mix[:fi]*=np.linspace(0,1,fi); mix[-fo:]*=np.linspace(1,0,fo)
mix=np.tanh(mix*1.2)
mix=mix/np.max(np.abs(mix))*0.89
st=np.stack([mix,mix],1)
st=(st*32767).astype(np.int16)
w=wave.open('musica.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
print('ok')
