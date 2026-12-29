from pathlib import Path

p = Path(__file__).resolve().parent.parent / "index.html"
t = p.read_text(encoding="utf-8")
t = t.replace("?v=18", "?v=20")
t = t.replace("images/wave-beauty.jpg?v=19", "images/wave-beauty.jpg?v=20")
t = t.replace("images/wave-story.jpg?v=19", "images/wave-story.jpg?v=20")

old_glow = (
    '            <img class="wave-banner-photo" src="images/hero-banner.jpg?v=20" '
    'srcset="images/hero-banner-1280.jpg?v=20 1280w, images/hero-banner.jpg?v=20 1280w" '
    'sizes="100vw" width="1280" height="720" alt="Shreya Chidurala">'
)
new_glow = (
    '            <img class="wave-banner-photo" src="images/wave-about.jpg?v=20" '
    'width="1280" height="720" alt="Shreya in a cream top and brown skirt, full length in a hallway" '
    'style="object-position:center 38%" loading="lazy">'
)
if old_glow not in t:
    raise SystemExit("glow wave block not found")
t = t.replace(old_glow, new_glow)

replacements = {
    'width="864" height="1152" alt="Shreya in soft warm light" style="object-position:center 42%"': (
        'width="768" height="1024" alt="Close portrait of Shreya on a peach backdrop in a white polka-dot top" '
        'style="object-position:center 32%"'
    ),
    'srcset="images/glam-900.jpg?v=20 864w, images/glam.jpg?v=20 864w"': (
        'srcset="images/glam-900.jpg?v=20 768w, images/glam.jpg?v=20 768w"'
    ),
    'srcset="images/portrait-900.jpg?v=20 864w, images/portrait.jpg?v=20 864w"': (
        'srcset="images/portrait-900.jpg?v=20 768w, images/portrait.jpg?v=20 768w"'
    ),
    'srcset="images/cafe-720.jpg?v=20 720w, images/cafe.jpg?v=20 864w"': (
        'srcset="images/cafe-720.jpg?v=20 576w, images/cafe.jpg?v=20 576w"'
    ),
    'srcset="images/ig-09-800.jpg?v=20 800w, images/ig-09.jpg?v=20 864w"': (
        'srcset="images/ig-09-800.jpg?v=20 768w, images/ig-09.jpg?v=20 720w"'
    ),
}

for old, new in replacements.items():
    t = t.replace(old, new)

# Per-slot alt / dimensions (unique contexts)
t = t.replace(
    'images/ig-02.jpg?v=20" width="720" height="1280" alt="Shreya in a purple saree on a staircase" style="object-position:center 18%"',
    'images/ig-02.jpg?v=20" width="720" height="960" alt="Shreya in a pink floral dress on an outdoor alley" style="object-position:center 28%"',
)
t = t.replace(
    'images/ig-00.jpg?v=20" width="720" height="1280" alt="Shreya at a Pantene launch" style="object-position:center 8%"',
    'images/ig-00.jpg?v=20" width="720" height="720" alt="Shreya holding a gold lipstick against a red backdrop" style="object-position:center 35%"',
)
t = t.replace(
    'width="864" height="1152" alt="Shreya in soft warm light" loading="lazy"',
    'width="768" height="1024" alt="Close portrait of Shreya on a peach backdrop" style="object-position:center 30%" loading="lazy"',
    1,
)
t = t.replace(
    'width="864" height="1152" alt="" loading="lazy"',
    'width="576" height="1024" alt="" style="object-position:center 38%" loading="lazy"',
    1,
)
# belief cafe was first 864 - need targeted fixes
t = t.replace(
    '<figure class="belief-shot shot-a">\n                        <img src="images/glam.jpg?v=20" srcset="images/glam-900.jpg?v=20 768w, images/glam.jpg?v=20 768w" sizes="120px" width="864" height="1152" alt="" loading="lazy">',
    '<figure class="belief-shot shot-a">\n                        <img src="images/glam.jpg?v=20" srcset="images/glam-900.jpg?v=20 768w, images/glam.jpg?v=20 768w" sizes="120px" width="768" height="1024" alt="" style="object-position:center 30%" loading="lazy">',
)
t = t.replace(
    '<figure class="belief-shot shot-b">\n                        <img src="images/cafe.jpg?v=20" srcset="images/cafe-720.jpg?v=20 576w, images/cafe.jpg?v=20 576w" sizes="120px" width="576" height="1024" alt="" style="object-position:center 38%" loading="lazy">',
    '<figure class="belief-shot shot-b">\n                        <img src="images/cafe.jpg?v=20" srcset="images/cafe-720.jpg?v=20 576w, images/cafe.jpg?v=20 576w" sizes="120px" width="576" height="1024" alt="" style="object-position:center 42%" loading="lazy">',
)
t = t.replace(
    '<figure class="belief-shot shot-c">\n                        <img src="images/portrait.jpg?v=20" srcset="images/portrait-900.jpg?v=20 768w, images/portrait.jpg?v=20 768w" sizes="120px" width="864" height="1152" alt="" loading="lazy">',
    '<figure class="belief-shot shot-c">\n                        <img src="images/portrait.jpg?v=20" srcset="images/portrait-900.jpg?v=20 768w, images/portrait.jpg?v=20 768w" sizes="120px" width="768" height="1024" alt="" style="object-position:center 30%" loading="lazy">',
)
t = t.replace(
    '<figure class="belief-shot shot-d">\n                        <img src="images/ig-02.jpg?v=20" width="720" height="1280" alt="" loading="lazy">',
    '<figure class="belief-shot shot-d">\n                        <img src="images/ig-02.jpg?v=20" width="720" height="960" alt="" style="object-position:center 28%" loading="lazy">',
)

t = t.replace(
    'alt="Shreya in soft warm light" loading="lazy">\n            <div class="wave-banner-shade"></div>\n            <div class="wave-banner-copy">\n                <h2>Soft light, close frames</h2>',
    'alt="Shreya holding a gold lipstick at a beauty shoot" style="object-position:center 32%" loading="lazy">\n            <div class="wave-banner-shade"></div>\n            <div class="wave-banner-copy">\n                <h2>Soft light, close frames</h2>',
)

t = t.replace(
    'images/ig-09.jpg?v=20" srcset="images/ig-09-800.jpg?v=20 768w, images/ig-09.jpg?v=20 720w" sizes="100vw" width="864" height="1152" alt="Shreya in front of a colour mural" style="object-position:center 42%"',
    'images/ig-09.jpg?v=20" srcset="images/ig-09-800.jpg?v=20 768w, images/ig-09.jpg?v=20 720w" sizes="100vw" width="720" height="960" alt="Shreya in a pink floral dress on an outdoor alley" style="object-position:center 32%"',
)

t = t.replace(
    'alt="Portrait of Shreya in soft warm light" style="object-position:center 34%"',
    'width="768" height="1024" alt="Close portrait of Shreya on a peach backdrop" style="object-position:center 30%"',
)

t = t.replace(
    'images/ig-08.jpg?v=20" width="720" height="1280" alt="Full-length café portrait" loading="lazy"',
    'images/ig-08.jpg?v=20" width="576" height="1024" alt="Full-length portrait in a sunlit hallway" style="object-position:center 40%" loading="lazy"',
)

t = t.replace(
    'width="864" height="1152" alt="Shreya standing in a café" style="object-position:center 28%"',
    'width="576" height="1024" alt="Shreya at a café table with brunch and leaf shadows" style="object-position:center 42%"',
)

t = t.replace(
    'images/ig-02.jpg?v=20" width="720" height="1280" alt="Shreya in a purple saree on a staircase" style="object-position:center 38%"',
    'images/ig-02.jpg?v=20" width="720" height="960" alt="Shreya in a pink floral dress outdoors" style="object-position:center 30%"',
)

for reel_alt, new_dims in [
    ('alt="The outfit edit"', 'width="720" height="960" alt="The outfit edit — pink floral dress" style="object-position:center 28%"'),
    ('alt="A soft-glam reset"', 'width="720" height="720" alt="A soft-glam reset — lipstick moment" style="object-position:center 35%"'),
    ('alt="A slow morning"', 'width="576" height="1024" alt="A slow morning — laughing in a ball pit" style="object-position:center 25%"'),
    ('alt="After hours"', 'width="576" height="1024" alt="After hours — casual black tee and jeans" style="object-position:center 30%"'),
    ('alt="Evening light"', 'width="576" height="1024" alt="Evening light — hallway full length" style="object-position:center 38%"'),
]:
    t = t.replace(f'width="720" height="1280" {reel_alt}', new_dims)

t = t.replace(
    'images/ig-00.jpg?v=20" width="720" height="720" alt="Pantene launch set"',
    'images/ig-00.jpg?v=20" width="720" height="720" alt="Beauty launch — gold lipstick moment" style="object-position:center 35%"',
)
t = t.replace(
    'alt="Lipstick beauty preview" loading="lazy"',
    'alt="Close-up beauty preview with gold lipstick" style="object-position:center center" loading="lazy"',
)
t = t.replace(
    'images/ig-03.jpg?v=20" width="720" height="1280" alt="Staze Beauty product moment"',
    'images/ig-03.jpg?v=20" width="720" height="720" alt="Brand product moment with gold lipstick" style="object-position:center 35%"',
)
t = t.replace(
    'images/ig-07.jpg?v=20" width="576" height="1024" alt="Festive look from a gathering"',
    'images/ig-07.jpg?v=20" width="576" height="1024" alt="Casual street-style look, black tee and jeans" style="object-position:center 30%"',
)

t = t.replace(
    'alt="Shreya in warm daylight" loading="lazy">\n            <div class="wave-banner-shade"></div>\n            <div class="wave-banner-copy">\n                <h2>Let’s make the next story</h2>',
    'alt="Shreya in a pink floral dress outdoors" style="object-position:center 35%" loading="lazy">\n            <div class="wave-banner-shade"></div>\n            <div class="wave-banner-copy">\n                <h2>Let’s make the next story</h2>',
)

t = t.replace(
    '<meta property="og:image:alt" content="Close portrait of Shreya Chidurala">',
    '<meta property="og:image:alt" content="Close portrait of Shreya on a peach backdrop">',
)

p.write_text(t, encoding="utf-8")
print("patched index.html")