import subprocess
import time
import urllib.request
import os
import shutil

# 1. Clean .next if exists
if os.path.exists('.next'):
    shutil.rmtree('.next', ignore_errors=True)
    print("Cleaned .next folder")

# 2. Run next dev with shell=True on Windows
proc = subprocess.Popen('npx next dev -p 3005', shell=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)

# Wait 10 seconds for Next.js to start
time.sleep(10)

try:
    req = urllib.request.urlopen('http://localhost:3005', timeout=15)
    body = req.read().decode('utf-8')
    print("Dev Server Status:", req.status)
    print("Body length:", len(body))
    print("Has brand name:", "ZYPHORA SATTAR" in body)
except Exception as e:
    print("Error requesting dev server:", e)
finally:
    proc.terminate()
    try:
        proc.wait(timeout=5)
    except:
        proc.kill()
    out, _ = proc.communicate()
    print("=== DEV SERVER LOGS ===")
    print(out[-2000:])
