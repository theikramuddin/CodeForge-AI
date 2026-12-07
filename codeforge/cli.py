import argparse, ast, json, shutil, subprocess, sys, time
from pathlib import Path

REQUIRED = ["instruction.md","solution/solution.patch","tests/fail_to_pass.json",
"tests/pass_to_pass.json","tests/run-tests.sh","environment/Dockerfile","task.toml"]

def run(cmd,cwd=None,log=None,check=True):
    print("$"," ".join(map(str,cmd)))
    p=subprocess.run(list(map(str,cmd)),cwd=cwd,text=True,stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
    print(p.stdout[-3500:])
    if log:
        Path(log).parent.mkdir(parents=True,exist_ok=True); Path(log).write_text(p.stdout,encoding="utf-8")
    if check and p.returncode: raise RuntimeError(f"Command failed ({p.returncode}): {cmd}")
    return p

def cfg(path):
    import tomllib
    with open(path,"rb") as f:return tomllib.load(f)

def dump(path,obj):
    Path(path).parent.mkdir(parents=True,exist_ok=True)
    Path(path).write_text(json.dumps(obj,indent=2),encoding="utf-8")

def init(a):
    repo=Path(a.repo_dir).resolve(); repo.parent.mkdir(parents=True,exist_ok=True)
    if not (repo/".git").exists():
        if repo.exists(): raise RuntimeError("Target directory exists but is not a Git repository.")
        run(["git","clone",a.url,repo])
    run(["git","fetch","--tags","--force"],cwd=repo)
    if not a.tag and not a.commit: raise RuntimeError("Specify a stable release --tag or verified --commit.")
    run(["git","checkout","--detach",a.tag or a.commit],cwd=repo)
    sha=run(["git","rev-parse","HEAD"],cwd=repo).stdout.strip()
    if len(sha)!=40: raise RuntimeError("Could not obtain full 40-character commit SHA.")
    if run(["git","status","--porcelain"],cwd=repo).stdout.strip(): raise RuntimeError("Baseline is not clean.")
    path=Path(a.config); path.parent.mkdir(parents=True,exist_ok=True)
    lines=[
      '[repository]', 'name = "click"', f'url = "{a.url}"', f'path = "{repo.as_posix()}"',
      f'base_ref = "{a.tag or a.commit}"', f'base_commit = "{sha}"',
      'language = "python"', 'test_runner = "pytest"',
      'install_command = "python -m pip install -e ."', 'test_command = "python -m pytest"',
      '', '[harbor]', 'version = "0.25.*"', '', '[generation]',
      'required_task_count = 5', 'status = "draft"'
    ]
    path.write_text("\n".join(lines)+"\n",encoding="utf-8")
    print("Pinned baseline SHA:",sha,"\\nConfig:",path)

def baseline(a):
    c=cfg(a.config); repo=c["repository"]["path"]; sha=c["repository"]["base_commit"]
    if run(["git","rev-parse","HEAD"],cwd=repo).stdout.strip()!=sha: raise RuntimeError("HEAD differs from pinned SHA.")
    if run(["git","status","--porcelain"],cwd=repo).stdout.strip(): raise RuntimeError("Repository is dirty.")
    out=Path(a.artifacts)/"baseline"; out.mkdir(parents=True,exist_ok=True)
    run([sys.executable,"-m","pip","install","-e","."],cwd=repo,log=out/"install.log")
    p=run([sys.executable,"-m","pytest","-q"],cwd=repo,log=out/"pytest.log",check=False)
    dump(out/"baseline.json",{"base_commit":sha,"pytest_exit_code":p.returncode,
      "baseline_passed":p.returncode==0,"timestamp_utc":time.strftime("%Y-%m-%dT%H:%M:%SZ",time.gmtime())})
    if p.returncode: raise RuntimeError("Original pytest suite failed. Stop before task generation.")
    print("BASELINE VERIFIED.")

def analyze(a):
    c=cfg(a.config); repo=Path(c["repository"]["path"]); src=repo/"src"/"click"
    if not src.exists(): raise RuntimeError(f"Click source path not found: {src}")
    mods=[]
    for f in sorted(src.rglob("*.py")):
        try: tree=ast.parse(f.read_text(encoding="utf-8"))
        except (SyntaxError,UnicodeDecodeError): continue
        funcs=[]; classes=[]
        for n in ast.walk(tree):
            if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef)): funcs.append({"name":n.name,"line":n.lineno})
            elif isinstance(n,ast.ClassDef): classes.append({"name":n.name,"line":n.lineno})
        mods.append({"path":f.relative_to(repo).as_posix(),"functions":funcs,"classes":classes})
    tests=sorted(x.relative_to(repo).as_posix() for x in (repo/"tests").rglob("test*.py"))
    dump(a.output,{"repository":"pallets/click","base_commit":c["repository"]["base_commit"],
      "modules":mods,"test_files":tests,
      "caveat":"Static inventory only; it does not prove a proposed feature is absent."})
    print(f"Analysis saved: {a.output} ({len(mods)} modules, {len(tests)} test files).")

def draft(a):
    c=cfg(a.config); sha=c["repository"]["base_commit"]; out=Path(a.output); out.mkdir(parents=True,exist_ok=True)
    ideas=[
    ("command-aliases","Configurable command aliases","Add opt-in alternate command invocation names with deterministic help output and collision handling."),
    ("metadata-export","Structured command metadata export","Export a command tree and parameter metadata to a stable machine-readable structure."),
    ("context-default-provider","Context-scoped default providers","Provide computed defaults at a defined context scope with explicit precedence rules."),
    ("parameter-normalization","Opt-in parameter normalization hook","Normalize raw parameter values at a documented stage before type conversion."),
    ("invocation-lifecycle","Command invocation lifecycle hooks","Expose opt-in callbacks at defined invocation stages with ordering and exception semantics.")]
    for slug,title,desc in ideas:
        dump(out/f"{slug}.json",{"id":slug,"title":title,"description":desc,"base_commit":sha,
          "status":"DRAFT_NOT_NOVELTY_VERIFIED",
          "warning":"Audit source, docs, changelog and tests at the pinned SHA. Replace if behaviour already exists."})
    print("Wrote five candidate briefs. These are not yet accepted tasks.")

def package(a):
    src=Path(a.source); dest=Path(a.output); dest.mkdir(parents=True,exist_ok=True)
    tasks=sorted(x for x in src.iterdir() if x.is_dir())
    if len(tasks)!=5: raise RuntimeError(f"Expected exactly five task folders, found {len(tasks)}.")
    for t in tasks:
        missing=[p for p in REQUIRED if not (t/p).exists()]
        if missing: raise RuntimeError(f"{t.name} missing: {missing}")
        target=dest/t.name
        if target.exists(): shutil.rmtree(target)
        shutil.copytree(t,target)
    print("Copied five task packages. Harbor itself must validate task.toml and runner conventions.")

def validate(a):
    tasks=Path(a.tasks); dirs=sorted(x for x in tasks.iterdir() if x.is_dir())
    if len(dirs)!=5: raise RuntimeError(f"Expected five tasks, found {len(dirs)}.")
    run(["harbor","--version"],check=False)
    for t in dirs:
        for agent in ("nop","oracle"):
            out=Path(a.output)/t.name/agent
            cmd=["harbor","run","-p",t.resolve(),"-a",agent,"-k","1","-o",out.resolve(),"--no-delete","-y"]
            run(cmd,log=Path(a.output)/t.name/f"{agent}.log",check=False)
    print("Inspect outputs. Per participant guide: nop reward 0.0; oracle reward 1.0.")

def main():
    p=argparse.ArgumentParser(prog="codeforge"); sub=p.add_subparsers(dest="cmd",required=True)
    x=sub.add_parser("init"); x.add_argument("--url",default="https://github.com/pallets/click.git"); x.add_argument("--repo-dir",default="workspace/click"); x.add_argument("--tag"); x.add_argument("--commit"); x.add_argument("--config",default="config/project.toml"); x.set_defaults(fn=init)
    x=sub.add_parser("baseline"); x.add_argument("--config",default="config/project.toml"); x.add_argument("--artifacts",default="artifacts"); x.set_defaults(fn=baseline)
    x=sub.add_parser("analyze"); x.add_argument("--config",default="config/project.toml"); x.add_argument("--output",default="artifacts/repository_analysis.json"); x.set_defaults(fn=analyze)
    x=sub.add_parser("draft-tasks"); x.add_argument("--config",default="config/project.toml"); x.add_argument("--output",default="candidate_tasks"); x.set_defaults(fn=draft)
    x=sub.add_parser("package"); x.add_argument("--source",default="tasks"); x.add_argument("--output",default="harbor_tasks"); x.set_defaults(fn=package)
    x=sub.add_parser("validate"); x.add_argument("--tasks",default="harbor_tasks"); x.add_argument("--output",default="artifacts/harbor"); x.set_defaults(fn=validate)
    a=p.parse_args()
    try:a.fn(a)
    except Exception as e: print("ERROR:",e,file=sys.stderr); sys.exit(1)
if __name__=="__main__":main()
