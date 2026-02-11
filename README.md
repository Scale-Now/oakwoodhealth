Oakwood Family Health Center — Design Prototype

Files:
- index.html — main layout and content
- css/styles.css — visual styling and responsive rules
- js/script.js — interactions (nav hide/show, mobile overlay)

Notes and next steps:
- Replace placeholder assets in `assets/` (hero.mp4, hero-poster.jpg, img-primary.jpg, img-wellness.jpg, img-integrative.jpg, doc1.jpg, doc2.jpg, doc3.jpg) with high-quality cinematic video and images.
 - Replace placeholder assets in `assets/` (hero.mp4, hero-poster.jpg, img-primary.jpg, img-wellness.jpg, img-integrative.jpg, doc1.jpg, doc2.jpg, doc3.jpg) with high-quality cinematic video and images.

Image descriptions (suggested content for each asset):

- `hero.mp4` / `hero-poster.jpg`: Slow-motion montage of families at golden hour — parents walking with children, a clinician kneeling to greet a toddler, a small community workshop outdoors. Aim for warm color grading and soft focus to evoke calm.
- `img-primary.jpg`: Pediatric visit — clinician and parent interacting with a toddler on a lap; warm clinic lighting, eye-level engagement, gentle touch.
- `img-wellness.jpg`: Outdoor group support — several families seated in a circle under trees, relaxed and engaged, conveying belonging and conversation.
- `img-integrative.jpg`: Community wellness class — mixed-age participants following a gentle movement instructor in a bright, airy room.
- `doc1.jpg`, `doc2.jpg`, `doc3.jpg`: Team portraits — headshots with natural lighting, approachable expressions, neutral/soft backgrounds.

These descriptions are also embedded in the site as accessible references and visible captions to help users and content editors choose or replace imagery consistently.
- To preview locally: open `index.html` in your browser. For video autoplay testing, use Chrome/Edge and ensure `autoplay` is allowed.
- Fonts used: `Bree Serif` (headings) and `Inter` (body) via Google Fonts. Adjust if you have a custom brand font.

Accessibility/UX decisions:
- Nav hides on scroll and returns on scroll-up to keep focus on content.
- Zig-zag blocks linearize on mobile with images always appearing after text to reduce cognitive load.
- Mobile hamburger opens a full-screen overlay with thumb-friendly links; CTAs are full-width on narrow screens.

If you want, I can:
- Add real assets and fine-tune spacing/colors.
- Export a production-ready build with minified CSS/JS and image placeholders.

User-supplied doctor images
---------------------------

You supplied three image links to use for doctor/team portraits. I did not download these images automatically. Please verify copyright and licensing before using them in production.

Suggested local filenames (save into `assets/`):
- `doc4.jpg` — (source 1) https://in.images.search.yahoo.com/images/view;_ylt=Awrx.TtitYxpy10NJN.9HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzIzZGE0Njc2OGQyNzMwOTM1OWExMzU5N2VjMDdjYzM3BGdwb3MDMgRpdANiaW5n?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Dpedriatic%2Bdoctors%2Bimages%2Bfrom%2Bpinterest%26ei%3DUTF-8%26type%3DE210IN885G0%26fr%3Dmcafee%26fr2%3Dp%253As%252Cv%253Ai%252Cm%253Asb-top%26tab%3Dorganic%26ri%3D2&w=626&h=416&imgurl=i.pinimg.com%2F736x%2Fad%2F92%2F64%2Fad9264af6c0eca161ae924a7768ac9c3.jpg&rurl=https%3A%2F%2Fin.pinterest.com%2Fpin%2F914019686867266567%2F&size=35KB
- `doc5.jpg` — (source 2) https://in.images.search.yahoo.com/images/view;_ylt=Awr1SY7jtYxpjsgMIzy9HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzA5MWFhYTcwZDZjYjk2ZDg1YzY3MjU1MGMzYWE2ODU3BGdwb3MDMQRpdANiaW5n?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Doutdoor%2Btherapy%2Bsession%2Bimages%2Bfrom%2Bpinterest%26ei%3DUTF-8%26type%3DE210IN885G0%26fr%3Dmcafee%26fr2%3Dp%253As%252Cv%253Ai%252Cm%253Asb-top%26tab%3Dorganic%26ri%3D1&w=626&h=351&imgurl=img.freepik.com%2Fpremium-photo%2Foutdoor-therapy-therapist-leading-group-session_972075-11497.jpg&rurl=https%3A%2F%2Fwww.freepik.com%2Fpremium-ai-image%2Foutdoor-therapy-therapist-leading-group-session_154316261.htm&size=66KB
- `doc6.jpg` — (source 3) https://in.images.search.yahoo.com/images/view;_ylt=Awrx.Tu6toxp3NMOZo69HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkA2JkMDkwNzQ4ZmY4MGMwYjA5ZDVlYjBkM2QwNmNmMzcxBGdwb3MDNDYEaXQDYmluZw--?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Ddoctor%2Bimages%2Bfrom%2Bpinterest%26type%3DE210IN885G0%26fr%3Dmcafee%26fr2%3Dpiv-web%26tab%3Dorganic%26ri%3D46&w=2000&h=2000&imgurl=img.freepik.com%2Fpremium-photo%2Findian-female-doctor-portrait-indian-female-doctor_890100-1237.jpg%3Fw%3D2000&rurl=https%3A%2F%2Fwww.freepik.com%2Fpremium-ai-image%2Findian-female-doctor-portrait-indian-female-doctor_94368281.htm&size=282KB

I added `assets/image-sources.txt` listing these links and the suggested filenames. To apply them locally, download each image and save under `assets/` using the filenames above; the site will reference `assets/doc4.jpg`, `assets/doc5.jpg`, and `assets/doc6.jpg` for the team portraits.
