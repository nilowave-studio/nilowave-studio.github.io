# الرندر المجاني على GitHub Actions

الملف: `.github/workflows/render.yml` في ريبو `nilowave-studio/nilowave-studio.github.io`.

## إيه اللي بيشتغل

| الوظيفة | بتعمل إيه | الوقت المقاس |
| --- | --- | --- |
| `ffmpeg render` | بتنزّل/تقرأ الماستر، تقص منه ثواني وتعمله إنكود بpreset من عندنا، تطلع الفيديو + فريم PNG + ملخص JSON | ثواني للإنكود نفسه (شوف الملخص تحت) |
| `blender render` | بتثبّت Blender وترندر فريم 1080p بـCycles على CPU (سنة أو ملف .blend) | دقيقتين تقريبًا للفريم الواحد بمشهد بسيط |

كل حاجة بتشتغل على `ubuntu-latest` من GitHub، من غير أي كارت ولا سيرفر بفلوس.

## إزاي تطلق رندر

### ١) من الموقع
`Actions` → `Render (free GitHub runner)` → `Run workflow` → املأ الخانات → `Run workflow`.

### ٢) من الشل بأمر واحد (لو `gh` متثبت)
```bash
gh workflow run render.yml \
  --repo nilowave-studio/nilowave-studio.github.io \
  -f source=assets/video/egyptian-scene-plates-preview-1080p.mp4 \
  -f start=0 -f duration=20 -f preset=master1080
```
`gh` لازم يكون مسجل دخول (`gh auth login`) بحساب عنده صلاحية على الريبو.

### ٣) من الشل بـcurl (من غير `gh`)
```bash
curl -X POST \
  -H "Authorization: Bearer $GH_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/nilowave-studio/nilowave-studio.github.io/actions/workflows/render.yml/dispatches \
  -d '{"ref":"main","inputs":{"source":"assets/video/egyptian-scene-plates-preview-1080p.mp4","start":"0","duration":"20","preset":"master1080","blender_frames":"0"}}'
```
`GH_TOKEN` = توكن GitHub شخصي (fine-grained) فيه صلاحية `Actions: write` على الريبو. خليه في متغير بيئة على جهازك، ومتحطّهوش في الريبو ولا في الworkflow.

## المدخلات

| المدخل | المعنى |
| --- | --- |
| `source` | مسار الملف جوه الريبو، أو رابط `https://` لملف فيديو |
| `start` | من الثانية الكام (0 = من الأول) |
| `duration` | كام ثانية (0 = الملف كله) |
| `preset` | `master1080` (H.264 CRF 18 لـ1080p) · `reel1080` (1080×1920 عمودي 30fps) · `prores422` (Mezzanine للتكملة في برنامج مونتاج) |
| `blender_frames` | `1` يشغّل وظيفة Blender، `0` يتخطاها |
| `blend_path` | مسار ملف `.blend` في الريبو (فاضي = مشهد اختبار procedural) |

## إزاي تستلم الملفات

1. **Artifacts من صفحة الرن:** افتح `Actions` → الرن → تحت `Artifacts` نزّل `render-<run_id>` (فيه الفيديو + الفريم + `summary.json`)، أو من الشل:
   ```bash
   gh run download <run_id> --repo nilowave-studio/nilowave-studio.github.io -n render-<run_id>
   ```
   مدة الاحتفاظ ٧ أيام.
2. **فرع `render-out`:** بعد كل رن بينزل عليه `summary.json` + `frame.png` (آخر رن). الفرع ده مش بيتنشر على الموقع، ومفيش عليه أي deploy.
   - `https://raw.githubusercontent.com/nilowave-studio/nilowave-studio.github.io/render-out/summary.json`
   - `https://raw.githubusercontent.com/nilowave-studio/nilowave-studio.github.io/render-out/frame.png`
3. **Blender:** نفس الفكرة على فرع `render-out-blender` (`frame.png` + `README.md` فيه وقت الرندر).

## حدود مهمة

- **الدقايق:** الريبو ده عام (public) فدقايق GitHub Actions عليه **غير محدودة**. الريبو الخاص بيدّي **٢٠٠٠ دقيقة شهريًا** مجانًا.
- **الخصوصية:** لأن الريبو عام، أي artifact بيرفعه الرندر بيبقى متاح لصاحب الريبو ولأي حد عنده الرابط. للشغل الحساس (شغل عملاء) الأحسن ريبو **خاص** (٢٠٠٠ دقيقة شهريًا) بدل العام.
- **مفيش أسرار في الـworkflow:** مفيش أي توكن مكتوب. الـworkflow بيستخدم `github.token` اللي GitHub بيوفره للرن نفسه (بيتبني في اللحظة وبيتمسح بعدها) عشان ينشر الملخص والفريم على فرع `render-out`.
- **مفيش deploy اتأثر:** الـworkflow بيشتغل يدوي بس (`workflow_dispatch`)، مش على push، فمش بيلمس نشر الموقع.
