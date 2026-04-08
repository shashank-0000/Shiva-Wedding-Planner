import os
import re

html_files = [
    'index.html', 'about.html', 'services.html',
    'gallery.html', 'testimonials.html', 'contact.html'
]

replacements = [
    (r'bg-black', 'bg-white'),
    (r'bg-\[\#0a0a0a\]', 'bg-gray-50'),
    (r'bg-\[\#050505\]', 'bg-gray-50'),
    (r'text-silver-white', 'text-gray-800'),
    (r'text-white/80', 'text-gray-900/80'),  # Keep some white texts if they are buttons etc, but general text needs changing. Wait, text-white inside buttons should be kept.
    (r'text-gray-300', 'text-gray-600'),
    (r'text-gray-400', 'text-gray-600'),
    (r'border-gray-800', 'border-gray-200'),
    (r'border-gray-900', 'border-gray-200'),
    (r'text-white', 'text-gray-900'), # This might hit buttons. I will avoid generic text-white replacement and do it manually where needed. Let's remove this one.
]

def update_file(filepath):
    if not os.path.exists(filepath): return
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Specific targeted replacements for light theme
    content = content.replace('bg-black', 'bg-white')
    content = content.replace('bg-[#0a0a0a]', 'bg-gray-50')
    content = content.replace('bg-[#050505]', 'bg-gray-50')
    content = content.replace('text-silver-white', 'text-gray-800')
    content = content.replace('text-gray-300', 'text-gray-600')
    content = content.replace('text-gray-400', 'text-gray-600')
    content = content.replace('border-gray-800', 'border-gray-200')
    content = content.replace('border-gray-900', 'border-gray-200')
    content = content.replace('hover:border-white', 'hover:border-gray-800')
    content = content.replace('hover:text-white', 'hover:text-velvet-mehroon')
    
    # In footer, buttons
    content = content.replace('text-white', 'text-gray-900')
    content = content.replace('btn-premium text-gray-900', 'btn-premium text-white') # Fix btn
    content = content.replace('text-gray-900 flex items-center justify-center', 'text-white flex items-center justify-center') # Fix hero buttons
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

for file in html_files:
    update_file(file)

print("Theme updated in HTML files")
