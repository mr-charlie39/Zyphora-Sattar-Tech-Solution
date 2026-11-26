import glob
import re

files = glob.glob('src/**/*.tsx', recursive=True) + glob.glob('src/**/*.ts', recursive=True)
print('Total files to check:', len(files))

replacements = [
    # Replace section backgrounds
    (r"backgroundColor:\s*['\"]#(?:f8fafc|f1f5f9)['\"]", "backgroundColor: 'var(--color-soft-beige, #F8E2C5)'"),
    (r"backgroundColor:\s*['\"]#(?:ffffff|fff)['\"]", "backgroundColor: 'var(--color-warm-cream, #FFF0D8)'"),
    (r"backgroundColor:\s*['\"]#(?:1a2e4a)['\"]", "backgroundColor: 'var(--color-deep-black, #111111)'"),
    (r"background:\s*['\"]#(?:1a2e4a)['\"]", "background: 'var(--color-deep-black, #111111)'"),
    (r"border:\s*['\"]4px solid #fff['\"]", "border: '4px solid var(--color-brand-yellow, #F4C20D)'"),
    (r"border:\s*['\"]6px solid #fff['\"]", "border: '6px solid var(--color-soft-beige, #F8E2C5)'"),
    (r"border:\s*['\"]1px solid #cbd5e1['\"]", "border: '1px solid var(--color-border, #E8CFB0)'"),
    (r"border:\s*['\"]1px solid #e2e8f0['\"]", "border: '1px solid var(--color-border, #E8CFB0)'"),
]

changed_count = 0
for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    orig = content
    for pat, repl in replacements:
        content = re.sub(pat, repl, content)
    
    if content != orig:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
        changed_count += 1
        print('Updated inline styles in:', file)

print('Total files updated:', changed_count)
