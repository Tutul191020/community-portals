# Test fixtures

Both files are trimmed excerpts of live BDJobsToday pages, captured on
2026-11-29. They are checked in so the parser tests never touch the network.

| File | Source | Trimmed how |
| --- | --- | --- |
| `search-results.html` | `https://bdjobstoday.com/search.php?q=engineer` | First ~7 KB of the result table, three postings |
| `detail.html` | `https://bdjobstoday.com/job_details.php?id=294233` | Starts mid-attribute (`ollapse">`), includes an earlier posting (id 294033) before `Position :`, and continues through Organization Information, the company-jobs form, and `PrintView` |

The markup is unchanged apart from being cut down; comments in each file record
the URL and date. If the board changes its layout, recapture with the same
selection and `curl` user agent rather than hand-editing the HTML.