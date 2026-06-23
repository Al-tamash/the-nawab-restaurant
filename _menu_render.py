import pypdfium2 as pdfium
import os

src = r"C:\Users\Mohd Azimullah\Downloads\Nawaab's Menu 3.pdf"
out_dir = r"C:\Altamash Next js  Project\the-nawaabs-restaurant\_menu_pages"
os.makedirs(out_dir, exist_ok=True)

pdf = pdfium.PdfDocument(src)
print(f"Total pages: {len(pdf)}")
for i in range(len(pdf)):
    page = pdf[i]
    # Render at 2x scale for clarity
    bitmap = page.render(scale=2.0)
    img = bitmap.to_pil()
    path = os.path.join(out_dir, f"page_{i+1:02d}.png")
    img.save(path, "PNG")
    print(f"Saved {path}  ({img.size})")
