# Som do avião (audio/pouso_parte.wav, 5,7 s) no começo, sob a narração, e mux no vídeo final.
import subprocess
B = 'audio/pouso_parte.wav'
fc = (
    "[0:a]afade=t=in:d=0.3,afade=t=out:st=4.2:d=1.5,"
    "volume='if(lt(t,2.4),3.5,if(lt(t,3.2),3.5-(t-2.4)/0.8*2.3,1.2))':eval=frame,"
    "aresample=48000,aformat=channel_layouts=stereo[bg];"
    "[1:a][bg]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[o]"
)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B, '-i', 'audio/narracao.wav', '-filter_complex', fc,
                '-map', '[o]', 'audio/mix.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'nomadix_chegamos.mp4', '-i', 'audio/mix.wav', '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'nomadix_chegamos_final.mp4'], check=True)
print('ok')
