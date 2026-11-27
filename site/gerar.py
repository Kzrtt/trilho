"""Gera site/data/kit.json com os números do kit (contados no repositório) e confere site/data/versoes.json.

Uso: python3 site/gerar.py   (rode a cada versão nova, antes do commit)
"""
import json
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITE = RAIZ / 'site'


def contar_leis():
    txt = (RAIZ / 'front' / 'AGENTS.md').read_text()
    return len(re.findall(r'^\s?\d+\. \*\*', txt, re.M))


def leis():
    txt = (RAIZ / 'front' / 'AGENTS.md').read_text()
    out = []
    for m in re.finditer(r'^\s?(\d+)\. \*\*(.+?)\*\*(.*?)(?=^\s?\d+\. \*\*|^#|\Z)', txt, re.M | re.S):
        corpo = re.sub(r'\s+', ' ', m.group(3)).strip()
        corpo = re.sub(r'\*\*(.+?)\*\*', r'\1', corpo)
        corpo = re.sub(r'`([^`]+)`', r'\1', corpo)
        out.append({'n': int(m.group(1)), 'titulo': m.group(2).strip().rstrip('.'), 'texto': corpo})
    return out


def docs_padrao():
    out = []
    for f in sorted((RAIZ / 'front' / 'docs' / 'padrao').glob('[0-9][0-9]-*.md')):
        titulo = f.read_text().splitlines()[0].lstrip('# ').split('—', 1)[-1].strip()
        out.append({'arquivo': f.name, 'titulo': titulo})
    return out


def skills(lado):
    return sorted(p.parent.name for p in (RAIZ / lado / '.claude' / 'skills').glob('*/SKILL.md'))


def main():
    vs = json.loads((SITE / 'data' / 'versoes.json').read_text())['versoes']
    for v in vs:
        assert re.fullmatch(r'\d+\.\d+\.\d+', v['versao']), v['versao']
        assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', v['data']), v['data']
    nums = [tuple(map(int, v['versao'].split('.'))) for v in vs]
    assert nums == sorted(nums, reverse=True), 'versoes.json: a mais nova primeiro'
    kit = {
        'versao': vs[0]['versao'],
        'leis': leis(),
        'docs_padrao': docs_padrao(),
        'docs_arquitetura': sorted(p.name for p in (RAIZ / 'back' / 'docs' / 'arquitetura').glob('*.md')),
        'skills_front': skills('front'),
        'skills_back': skills('back'),
    }
    kit['numeros'] = {'leis': len(kit['leis']), 'docs_padrao': len(kit['docs_padrao']), 'docs_arquitetura': len(kit['docs_arquitetura']),
                      'skills': len(kit['skills_front']) + len(kit['skills_back']), 'versoes': len(vs)}
    assert kit['numeros']['leis'] == contar_leis() == 20, kit['numeros']
    (SITE / 'data' / 'kit.json').write_text(json.dumps(kit, ensure_ascii=False, indent=1))
    print(json.dumps(kit['numeros']), 'versão', kit['versao'])


if __name__ == '__main__':
    main()
