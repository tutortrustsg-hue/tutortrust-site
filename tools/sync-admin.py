# Regenerates the "Free Notes" collections in admin/config.yml from content/notes/*/set.json.
# Usage: python3 tools/sync-admin.py   (run from the repo root after adding a new notes set)
import json, os, re
sets = sorted([d for d in os.listdir('content/notes') if os.path.exists(f'content/notes/{d}/set.json')],
              key=lambda d: json.load(open(f'content/notes/{d}/set.json')).get('order', 99))
p = 'admin/config.yml'; s = open(p).read()
s = re.sub(r"- name: notes[^\n]*\n(?:(?!- name: )[^\n]*\n)*", "", s)  # drop old notes collections
blocks = []
for d in sets:
    c = json.load(open(f'content/notes/{d}/set.json'))
    blocks.append(f'''- name: notes_{d.replace('-', '_')}
  label: "Free Notes – {c['short']}"
  label_singular: "{c['short']} topic"
  folder: content/notes/{d}
  create: true
  extension: md
  format: frontmatter
  slug: '{{{{slug}}}}'
  summary: '{{{{order}}}}. {{{{title}}}}'
  sortable_fields: [order, title]
  description: "Each topic appears at tutortrust.sg/resources/{d}/<topic>/. Don't rename a published topic's file, so its web address stays the same. After editing, ask for the PDFs to be regenerated."
  fields:
  - {{label: Title, name: title, widget: string}}
  - {{label: Google description, name: description, widget: text, hint: "1–2 sentences, about 150 characters."}}
  - {{label: Google title (optional), name: seo_title, widget: string, required: false}}
  - {{label: Short summary (shown in the topic list), name: short, widget: string, required: false}}
  - {{label: Icon (optional), name: icon, widget: string, required: false}}
  - {{label: Topic number, name: order, widget: number, value_type: int}}
  - {{label: Publish date, name: date, widget: datetime, format: YYYY-MM-DD, date_format: D MMM YYYY, time_format: false}}
  - {{label: Last updated (optional), name: updated, widget: datetime, format: YYYY-MM-DD, date_format: D MMM YYYY, time_format: false, required: false}}
  - {{label: Notes, name: body, widget: markdown}}
''')
s = s.replace('- name: posts\n', ''.join(blocks) + '- name: posts\n', 1)
open(p, 'w').write(s)
import yaml; yaml.safe_load(open(p)); print('admin collections:', len(blocks))
