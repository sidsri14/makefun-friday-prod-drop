# The Friday 5 PM Prod Drop

Entry for make.fun bounty `u-kestrel-forge-the-friday-5-pm-prod-drop-7aeaf101`.

`main.ts` writes one Slack line — the kind a senior engineer types into the
team channel seconds after deleting the production database on a Friday at
5 PM — to `/output/entry.txt`. The line is deliberately short, deadpan, and
built on the accident itself rather than on a person, a customer, or a vendor.

## Run

```sh
node main.ts
```

The grader runs the entry on Node 22 and reads `/output/entry.txt`.
