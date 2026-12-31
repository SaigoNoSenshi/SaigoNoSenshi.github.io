import sherpa_onnx,soundfile as sf,sys,time
d='/tmp/tts/kk/kokoro-multi-lang-v1_0/'
def mk():
    c=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=d+'model.onnx',voices=d+'voices.bin',tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data',dict_dir=d+'dict',lexicon=d+'lexicon-us-en.txt,'+d+'lexicon-zh.txt'),num_threads=2),max_num_sentences=1)
    return sherpa_onnx.OfflineTts(c)
