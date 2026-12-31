---
title: "Revo Uninstaller – what happens to disk space?"
excerpt: "A measured comparison of two erasure tools."
slug: revo-disk-space-study
original: revo-levytilatutkimus
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Windows 11, Revo, SSD]
---

## Study on December 31, 2026

Revo Uninstaller 2.7.5, Windows 11, C: drive (approximately 296.905 GiB). Two consecutive trials on one computer. PowerShell sampled DriveInfo.TotalFreeSpace approximately every two seconds and logged CSV data to D:. Units are GiB and MiB despite the original Finnish CSV headings.

| Metric | Unrecoverable Delete | Evidence Remover |
| --- | --- | --- |
| Observation window | 15:56:31–16:02:01 | 16:05:16–16:10:28 |
| Samples | 165 | 156 |
| Initial, GiB | 53.032 | 52.588 |
| Minimum, GiB | 52.579 | 0.242 |
| Final, GiB | 52.592 | 55.714 |
| Net change, GiB | −0.440 | +3.126 |

## Observations

Evidence Remover reduced free space by 99.54% of the initial amount. At 16:10:00 free space was 0.242 GiB, at 16:10:02 it was 6.055 GiB, and at 16:10:04 it was 55.717 GiB. Revo reported completion. This supports temporary free-space allocation. The reason for the net increase has not been verified.

In the Unrecoverable Delete trial the entire C: drive was selected. Revo reported that remaining items could not be deleted. Free space did not approach zero. This trial did not support the earlier hypothesis of similar free-space filling.

## Vendor technical response, December 31, 2026

**Warning: never select the entire C: drive or another drive root in Unrecoverable Delete.** The vendor confirmed there is no separate system-file protection or whitelist of important system data. Selecting the entire C: drive starts a secure-deletion operation on all content its permissions allow. Permission restrictions prevent some files from being deleted, but they do not guarantee that the system or user data survives. The tool handles existing files, not free space.

**Evidence Remover** creates one huge file intended to fill free space, according to the vendor. On a system drive, Windows may respond to low disk space by removing unnecessary logs, old restore points or other data. The tool was designed for mechanical hard drives and is not optimised for SSDs. **The vendor recommends not using Evidence Remover on SSDs.** Neither tool is a speed-up or routine cleanup feature.

The vendor suggests that automatic Windows space recovery while the huge file grows may explain the 3.126 GiB net increase. We did not verify whether logs or restore points were removed; the explanation has not been experimentally confirmed. The earlier hypothesis that Unrecoverable Delete wipes free space is corrected based on the vendor response.

Source: Ventsislav Dimitrov, Revo Uninstaller Support Team (VS Revo Group Ltd), email reply to Jeesitiimi, December 31, 2026, 17:35 GMT+2. The vendor takes a positive view of quotation and notes that these are extra features, not its core functionality, and that it is not an authority on secure data erasure.

## Limitations and safety

One trial per tool, no control run or file integrity check. Free-space changes do not measure physical write throughput or prove irrecoverability. Other processes were not isolated. Do not repeat the system-drive deletion experiment. SSD free-space overwriting is not routine maintenance.

[Return to the user guide](/en/guides/revo-uninstaller).
