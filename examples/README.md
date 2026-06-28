# Sample content (fictional)

This folder mirrors the vault structure and contains a small, **entirely fictional** dataset (client *Acme Corporation*, *Globex*) so you can see the dashboard, Bases and cross-links populated.

The operational folders in the vault ship **empty** on purpose, for a clean start. To try the demo:

```bash
# from the vault root — copy the samples into the live folders
cp -R examples/03_Projects/*      03_Projects/
cp -R examples/04_Activities/*    04_Activities/
cp -R examples/05_Meetings/*    05_Meetings/
cp -R examples/06_Notes/*         06_Notes/
cp -R examples/07_Accounts/*      07_Accounts/
cp -R examples/09_People/*        09_People/
```

Open `00_System/Dashboard.md` and the Bases — they'll light up. To go back to a clean vault, delete those copied notes (they all carry `sample: true` in the frontmatter, so they're easy to find).

Nothing here is real. Names, numbers, codes and architectures are invented to illustrate the model.
