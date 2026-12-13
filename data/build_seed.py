"""Build a NeetCode 150 / Blind 75 seed file from LeetCodeDataset.

usage: python3 -I build_seed.py <lists.json> <dataset_dir> <out.json>
Reads only; parses dataset strings with ast.literal_eval (no code execution).
"""
import ast, json, sys
from pathlib import Path

lists_path, data_dir, out_path = sys.argv[1], Path(sys.argv[2]), sys.argv[3]

# slug -> (pattern, blind75)
wanted = {}
for pattern, slugs in json.load(open(lists_path)).items():
    for s in slugs:
        wanted[s.rstrip("*")] = (pattern, s.endswith("*"))

records = {}
for f in ("train.jsonl", "test.jsonl"):
    for line in open(data_dir / f):
        r = json.loads(line)
        records[r["task_id"]] = r

class Invalid(Exception):
    """The dataset's own solution errored on this case: drop it."""

def pyify(s):
    # JSON literals -> Python literals (only whole words, outside of quotes is close enough here)
    import re
    return re.sub(r"\bnull\b", "None", re.sub(r"\btrue\b", "True", re.sub(r"\bfalse\b", "False", s)))

def parse_input(s):
    s = s.strip()
    if s.startswith("{"):
        return json.loads(s)
    call = ast.parse(f"f({pyify(s)})", mode="eval").body
    if call.args:
        raise ValueError("positional args")
    return {kw.arg: ast.literal_eval(kw.value) for kw in call.keywords}

def parse_output(s):
    if s.startswith("Error:"):
        raise Invalid
    try:
        return ast.literal_eval(s)
    except Exception:
        return s  # bare string output, e.g. abba

seed, missing, stats = [], [], {"cases": 0, "unparsed": 0}
for slug, (pattern, blind) in wanted.items():
    r = records.get(slug)
    if not r:
        missing.append(slug)
        continue
    cases, bad = [], 0
    for io in r["input_output"]:
        try:
            cases.append({"input": parse_input(io["input"]), "expected": parse_output(io["output"])})
        except Invalid:
            stats["dropped"] = stats.get("dropped", 0) + 1
        except Exception:
            bad += 1
    stats["cases"] += len(cases)
    stats["unparsed"] += bad
    seed.append({
        "slug": slug,
        "questionId": r["question_id"],
        "difficulty": r["difficulty"],
        "tags": r["tags"],
        "pattern": pattern,
        "lists": ["neetcode150"] + (["blind75"] if blind else []),
        "functionName": r["entry_point"].split(".")[-1],
        "starterCode": r["starter_code"],
        "solutionPython": r["completion"],
        "testCases": cases,
        "unparsedCases": bad,
    })

json.dump(seed, open(out_path, "w"), indent=1)
total = len(wanted)
blind = sum(1 for p, b in wanted.values() if b)
print(f"list sizes: neetcode150={total} blind75={blind}")
print(f"found in dataset: {len(seed)}/{total}; missing: {missing}")
print(f"test cases parsed: {stats['cases']}, dropped (solution errored): {stats.get('dropped', 0)}, unparsed: {stats['unparsed']}")
few = [(q["slug"], len(q["testCases"])) for q in seed if len(q["testCases"]) < 10]
print("problems with <10 cases:", few)
worst = sorted(seed, key=lambda q: -q["unparsedCases"])[:8]
print("most unparsed:", [(q["slug"], q["unparsedCases"], len(q["testCases"])) for q in worst if q["unparsedCases"]])
