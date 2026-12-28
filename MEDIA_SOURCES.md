# Publication video credits

The homepage uses silent video loops with still-image fallbacks. The linked papers, project sites and datasets are the sources of the research shown. The clips are edited for presentation; playback speed does not measure model throughput.

- **JIGAR · ICLR** — [SHOWMe example 0486 and the JIGAR reconstruction](https://jianiangong.github.io/JIGAR/#showme_0486). The input image is from [SHOWMe](https://github.com/naver/showme), Anilkumar Swamy et al., ICCV Workshops 2023, © 2023 Naver Corporation / Inria centre at the University Grenoble Alpes. The photograph is cropped and reframed alongside a rotating render of the hand–object reconstruction. The adapted JIGAR preview and poster are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) for noncommercial use. See [project credits](https://jianiangong.github.io/JIGAR/credits.html).
- **ContAff · AAAI** — [Figures 1 and 4](https://arxiv.org/pdf/2612.33503). Crops of grasps and corresponding contact maps, including the ContAff-Bind predictions for the bottle and bowl.
- **UniMotion · ECCV** — [Figures 1, 9 and 11](https://arxiv.org/pdf/2603.22282) and the [text-to-motion demo](https://wangzy01.github.io/UniMotion/#car-t2m). Sampled poses and video observations, caption excerpts and text-conditioned motion illustrate different tasks.
- **SkeletonLLM · ICML** — [Handstand 000024](https://wangzy01.github.io/SkeletonLLM/assets/gifs/000024.gif) from the [project gallery](https://wangzy01.github.io/SkeletonLLM/). The left panel reprojects the 22 joints of the same [HumanML3D](https://github.com/EricGuo5513/HumanML3D) sequence ([data mirror](https://huggingface.co/datasets/NamYeongCho/HumanML3D_new)) with foot trails. The right panel reframes and brightens the original DrAction rendering. Both retain the same 130 frames at 20 fps.
- **Lens Privacy Sealing · TIP** — [Figures 3 and 9](https://arxiv.org/pdf/2605.19578). The physical lens rig, before/after captures, and a separate rock–paper–scissors input with the MSPNet attention map.
- **PePNet · TIP** — [Momo](https://modelscope.cn/datasets/shark3/momo) sample P068S005A002R017, frame index 2. Both panels turn around the same scan, using the same camera and time index. The right overlay shows the matching 15-joint LiDAR-HMR estimate, not motion-capture ground truth or an action prediction. [Figure 3](https://ieeexplore.ieee.org/abstract/document/11623406/) provides three more scans at 10, 20 and 25 m. Brightness and editorial corner marks help locate each person.
- **Superman · CVPR** — [Supplementary Figures S2 and S4](https://arxiv.org/pdf/2602.02401#page=13). Paired observations and estimated poses, then the published motion in-betweening example.
- **MP1 · AAAI** — [Robustness to Clutter and Lighting](https://mp1-2254.github.io/). Two cropped dual-arm experiments at approximately 2.45× and 2.8× speed.
- **ACTIVE · ICCV** — The [Waving examples](https://wangzy01.github.io/ACTIVE/) are aligned by action duration, not sensor timestamps. Nighttime observations come from [Figure 2](https://arxiv.org/pdf/2507.22522#page=4).
- **UST-SSM · ICCV** — [MSR-Action3D](https://github.com/wangzy01/UST-SSM) sample a15_s01_e01_sdepth at three time offsets. [Figure 5](https://arxiv.org/pdf/2508.14604#page=8) provides the SYNTHIA input and prediction pairs, cropped consistently with slightly enlarged points.
- **ClickDiff · ACM MM** — [Project results](https://github.com/wangzy01/ClickDiff/blob/HEAD/assets/append2_00.png) showing generated grasp poses and contact maps for five everyday objects.

Lato is bundled under the [SIL Open Font License](Lato-OFL.txt).

## Earlier homepage assets

The following notes refer to the original static figures and earlier video edits, not the current previews.

## JIGAR and ContAff (2027)

- JIGAR: [Jianian Gong et al., ICLR 2027](https://jianiangong.github.io/JIGAR/). `images/jigar-hammer.webp` is the [original render](https://jianiangong.github.io/JIGAR/assets/figures/showme_0486.webp) of [SHOWMe 0486](https://jianiangong.github.io/JIGAR/#showme_0486), a reconstructed hand and hammer. See [project and dataset credits](https://jianiangong.github.io/JIGAR/credits.html). No input photograph is redistributed.
- ContAff: [Tianming Xu et al., AAAI 2027, Figure 4](https://arxiv.org/pdf/2612.33503#page=7). The two RGB images and two ContAff-Bind predictions in `images/contaff/` come from the [authors’ interactive examples](https://forroxy.github.io/ContAff/#examples), under `media/pairs/` with unchanged filenames. CSS frames the grasp in each photograph. The upper pair is A (body), the lower pair is B (pump); the full prediction maps are unmodified.

## Motion previews

These previews are derived from the authors' original project demonstrations. They are encoded as muted H.264 MP4 loops with JPEG posters for browser compatibility and reduced-motion display.

## SkeletonLLM

- Source gallery: https://wangzy01.github.io/SkeletonLLM/
- Source animation: `SkeletonLLM/assets/gifs/000024.gif` (Handstand).
- One uninterrupted animation shows the person standing, bending to place their hands on the floor, performing a handstand, and returning to standing. The original speed and complete 6.5-second sequence are preserved; no other clip is composited or concatenated.
- Black margins are cropped to a 320 × 320 square at (36, 60), preserving the motion extent across all frames. The preview runs at 20 fps, and its poster is extracted at 3 seconds.
- Output: `images/skeletonllm-preview.mp4` and `images/skeletonllm-preview.jpg`.

## MP1

- Source section: [Robustness to Clutter and Lighting](https://mp1-2254.github.io/).
- Top / Clutter 1: https://mp1-2254.github.io/assets/video/add/1.mp4
- Bottom / Lighting: https://mp1-2254.github.io/assets/video/add/4.mp4
- The demonstrations play at their original speed, stacked vertically. The bottom 80 pixels of each 1280 × 720 source are cropped to remove the table edge. The composite is 320 × 320 pixels, 15 fps, and approximately 38.13 seconds long; the shorter clutter sequence loops. Audio is removed.
- Output: `images/mp1-preview.mp4` and `images/mp1-preview.jpg`.

## PePNet publication preview (2026-10-29)

- `images/pepnet-figure1.png`: Figure 1 from the user-provided accepted manuscript `tip-ieee.pdf`, page 2. Both application panels and their labels are retained; the caption and adjacent Figure 2 are excluded.
- Paper: https://ieeexplore.ieee.org/abstract/document/11623406/
- Public manuscript record: https://research.lancaster-university.uk/en/publications/pepnet-pose-enhanced-point-cloud-network-for-lidar-based-human-ac/
- Rendered directly from the PDF at 3200px page height, with the figure region x=200, y=348, width=952, height=444. No generated or redrawn content.

## Profile photograph (2026-10-29)

- `images/wzy-harbour.jpg`: user-provided IMG_2852.JPG, web-optimized to 1800 × 1200 JPEG. Original retained outside the published site. EXIF/XMP, IPTC and comment metadata removed; ICC color profile retained.
- Circular display framing is CSS-only: full photo-column width (original A option size, restored 2026-10-30), with the source image at width 227%, left -4%, top -35%. No generated or retouched content.
