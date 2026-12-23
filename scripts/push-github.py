import json,sys,base64,pathlib
sys.path.insert(0,"/home/hatch/workspace/custom-connectors/custom.github/bin")
from github import call
root=pathlib.Path("/home/hatch/workspace/projects/Haven-and-Hue-Booking-Platform")
owner,repo="Mave100","haven-and-hue-booking-platform"
include=[]
for pat in ["app/**/*","src/**/*","public/**/*","database/*","scripts/*","tests/*","*.md","*.json","*.toml","*.mjs",".env.example",".gitignore","documentation/*.md"]:
    include += [p for p in root.glob(pat) if p.is_file()]
files=sorted(set(include)); tree=[]
for p in files:
    rel=str(p.relative_to(root))
    s,d=call("POST",f"/repos/{owner}/{repo}/git/blobs",{"content":base64.b64encode(p.read_bytes()).decode(),"encoding":"base64"})
    assert s==201,(rel,s,d); tree.append({"path":rel,"mode":"100644","type":"blob","sha":d["sha"]})
s,d=call("POST",f"/repos/{owner}/{repo}/git/trees",{"tree":tree}); assert s==201,(s,d)
s,c=call("POST",f"/repos/{owner}/{repo}/git/commits",{"message":sys.argv[1] if len(sys.argv)>1 else "Update Haven & Hue site","tree":d["sha"],
 "author":{"name":"Mave100","email":"30565566+Mave100@users.noreply.github.com"}})
assert s==201,(s,c)
s,r=call("PATCH",f"/repos/{owner}/{repo}/git/refs/heads/main",{"sha":c["sha"],"force":True})
print("pushed",c["sha"][:7],"ref",s)
