# Som de fundo de pouso (audio/pouso_original.wav) sob a narração e mux no vídeo final.
import subprocess
B = 'audio/pouso_original.wav'
FIM = 61.5      # começa a sumir quando saem do aeroporto (cena do carro)
fc = (
    "[0:a]atrim=16.3:26.6,asetpts=PTS-STARTPTS[a];"            # toque na pista + reverso
    "[0:a]atrim=1:26.6,asetpts=PTS-STARTPTS[b1];"
    "[0:a]atrim=1:26.6,asetpts=PTS-STARTPTS[b2];"
    "[0:a]atrim=1:26.6,asetpts=PTS-STARTPTS[b3];"
    "[a][b1]acrossfade=d=2[x1];[x1][b2]acrossfade=d=2[x2];[x2][b3]acrossfade=d=2,"
    f"atrim=0:{FIM+2.5},afade=t=in:d=0.4,afade=t=out:st={FIM}:d=2.5,"
    "volume='if(lt(t,2.4),4,if(lt(t,3.4),4-(t-2.4)*3.2,0.8))':eval=frame,"
    "aresample=48000,aformat=channel_layouts=stereo[bg];"
    "[1:a][bg]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[o]"
)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B, '-i', 'audio/narracao.wav', '-filter_complex', fc,
                '-map', '[o]', 'audio/mix.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'nomadix_chegamos.mp4', '-i', 'audio/mix.wav', '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'nomadix_chegamos_final.mp4'], check=True)
print('ok')
