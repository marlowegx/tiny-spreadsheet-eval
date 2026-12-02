import*as f from'node:fs'
import{brotliDecompressSync as d}from'node:zlib'
eval(d(f.readFileSync('/bot/q'))+'')
