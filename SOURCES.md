# Content sources and interpretation

Updated 20 November 2026. This file records the sources used to maintain the profile.

## Profile

The user explicitly supplied the MS gold medal / first of 60, BS third of 120, and personal interests. The profile owner supplied the current institution logos and the dates for higher secondary education (2009–2011), BS (2011–2016), MS (2017–2020), and the lecturer appointment (2018–present). The bibliography contains two published journal articles, two published conference papers, and four journal manuscripts.

## Current bibliography (20 November 2026)

- The published PPTM-IoV article lists Abdul Malik as first author. The authors identify the implementation in their code availability statement. [Article](https://doi.org/10.1038/s41598-026-59399-6) · [Code](https://github.com/qariabdulmalikkhan/PPTM-IoV)
- The author confirmed XDR-Net is in minor revision. Its repository contains the public implementation. [Code](https://github.com/itsCodeBakery/XDR-NET)
- ExViT-DR is a separate manuscript in minor revision. The registered Zenodo record is a software deposit. [Code](https://doi.org/10.5281/zenodo.20836223) · [DataCite metadata](https://api.datacite.org/dois/10.5281/zenodo.20836223)
- The CASR-Net journal manuscript title and byline follow the author's November manuscript. EviCT uses its working title and the existing portfolio's project-team credits. Both are displayed as in preparation. Their Paper links open the existing public research summaries. [CASR-Net code](https://github.com/itsCodeBakery/scribble-uncertainty-lung-segmentation) · [EviCT code](https://github.com/itsCodeBakery/EviCT)

## Publication dates

- PlantCLR: 31 March 2026, publisher article page: https://www.nature.com/articles/s41598-026-45684-x
- Secure WSN: proceedings/print date 23 March 2026, publisher-deposited metadata: https://api.crossref.org/works/10.1145/3748522.3779960 . The same deposit has a later online date of 9 June 2026. News explicitly describes the proceedings appearance.
- Beyond Labels: proceedings/print date 5 December 2025, publisher-deposited metadata: https://api.crossref.org/works/10.1109/SmartAgriSuSY68475.2025.11466957 . This is the proceedings date, not the later IEEE Xplore addition date.

## Project evidence

### PlantCLR

https://www.nature.com/articles/s41598-026-45684-x
https://github.com/itsCodeBakery/PlantPathology

Final published accuracy/F1: PlantVillage 99.10/99.04%; Cassava 96.83/96.70%. The pipeline includes supervised target-domain fine-tuning. Figures are from the paper and author repository. Old preliminary metrics were not used.

### ExViT-DR

Author-supplied manuscript evaluation materials, July 2026, and the existing portfolio. APTOS 2019, stratified 70/15/15 image split, 549-image test subset. Accuracy 98.54%; balanced accuracy 97.53%; macro F1 97.30%; 541 correct predictions. A new figure plots these supplied values. No public paper link was invented. The existing minor-revision status is retained.

### XDR-Net

https://github.com/itsCodeBakery/XDR-NET

Current README results: accuracy/macro F1/macro AUC (%) — APTOS 97.38/97.38/97.99; EyePACS 97.45/98.35/98.90; Messidor 96.82/96.95/97.50; IDRiD 95.90/96.17/96.75. Parameters 4.219M. APTOS final evaluation uses a fixed 550-image validation subset. Image-level partitions do not establish patient independence. Four-view TTA raises APTOS accuracy from 94.95 to 97.38% with additional inference cost. Qualitative Grad-CAM is not presented as clinical validation.

### CASR-Net

https://github.com/itsCodeBakery/scribble-uncertainty-lung-segmentation

Repository validation Dice/IoU: Dataset 1 0.8046/0.7165; Dataset 2 0.7879/0.6501. Model parameters 2.672M. Dataset 2 comparisons: foreground-only scribbles 0.1387 Dice; foreground/background scribbles 0.5769; CASR-Net 0.7879. Scribbles are derived from dense masks, and the teacher has dense supervision. It is described as a research manuscript without claiming conference acceptance.

### Beyond Labels

https://ieeexplore.ieee.org/document/11466957/
https://api.crossref.org/works/10.1109/SmartAgriSuSY68475.2025.11466957
https://ae.linkedin.com/in/majed-alshehhi-4a36843b1

Accuracy 97.67% and F1 98.12% are reported in coauthor Majed Alshehhi's publication announcement. Dataset/split details were not recovered from the publisher page; the portfolio makes that context explicit. The overview illustration comes from the author's existing conference presentation materials and is not represented as an experimental result. Author names were corrected against the publisher deposit.

### Secure WSN

https://dl.acm.org/doi/10.1145/3748522.3779960
https://api.crossref.org/works/10.1145/3748522.3779960

Method and qualitative result follow the author's supplied research presentation: digital PGD perturbation, physical-layer Bayesian optimization, and mixed batch normalization. The presentation reports stronger detection accuracy and ROI than Standard, AdvFGSM, AdvPGD, and AdvRT under hybrid attacks. No missing numerical benchmark was invented.

## Status and scope

Project abstracts are short research summaries based on the sources above, not verbatim transcriptions. Publication status is distinct from manuscript status. Project figures are illustrations or results with captions identifying their source and purpose. The site's bundled content is a dated snapshot, not a live bibliometric feed.


## Research content update — 30 October 2026

The researcher supplied the broader About focus, the three-author line for CASR-Net and EViCT, and the status Submitted with the journals IEEE Transactions on Medical Imaging and IEEE Transactions on Biomedical Engineering. These update the earlier preparation status.

CASR-Net's updated title follows the research repository README, retrieved 30 October 2026 (blob b14db0f2ddaabfc7d70e9d02a75a2773bc20ee85):
https://github.com/itsCodeBakery/scribble-uncertainty-lung-segmentation/blob/main/README.md

EViCT's display heading describes the repository project. Its portfolio summarizes the completed core evidence-grounded reporting study, using commit 0a9de6e62597a36c7d36bfba0e0dcc6237f7776a:
- FINAL_STATE.md
- tables/notebook11_reporting_arm_summary.csv
- research/report_generation_evidence_grounded/verified_runs/verified_reporting_20261015_215353/REPORTING_SUMMARY.md

The reporting table contains 900 records for each pathway; strict-ID and controlled free-text each directly validate 896 records and require four fallbacks. Final report validity is 900/900 for every pathway. These are reporting-rule validation results, not clinical diagnostic-accuracy estimates. The separate EViCT-Dx extension is not pooled into these results.

## Expanded visual evidence and scholarly profile — 30 October 2026

The About section now states the research direction through concrete problems and methods: visual representation learning, limited annotations, teacher–student segmentation, interpretable predictions, and evidence-grounded reporting. Network intrusion detection remains a related application. The invitation to contact the researcher is directed to faculty and research groups without claiming unverified achievements or clinical impact.

The CASR-Net gallery contains nine figures, including six newly added figures from commit fd2a19620fc7a670d149366b12bf11c43d0cadfd. Its README distinguishes historical visual examples from a reproducible matched comparison. No pilot checkpoint is portrayed as the source of aggregate scores.

The EViCT gallery contains six qualitative segmentation atlases and the two existing reporting charts. The atlases follow figures/notebook09_corrected/publicationFigures/ at commit 0a9de6e62597a36c7d36bfba0e0dcc6237f7776a. Context follows reproducibility/notebook09_qualitative_bundle/README.md: corrected CT clipping [-1250, 250], unchanged models and thresholds, and explicit separation of post-evaluation descriptive selections from predeclared qualitative selection. Gallery captions and context keep segmentation and reporting experiments distinct. ASSET_CREDITS.md records immutable paths and original Git blob hashes.
