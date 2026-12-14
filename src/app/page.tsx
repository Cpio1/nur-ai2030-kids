import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Contacts } from "@/components/Contacts";
import { Documents } from "@/components/Documents";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Food } from "@/components/Food";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Groups } from "@/components/Groups";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Main } from "@/components/Main";
import { ShapeDefs } from "@/components/decor/Shapes";

/**
 * Фотографии галереи читаются из public/images/gallery/ во время сборки.
 * Достаточно положить туда файлы .jpg/.jpeg/.png/.webp/.avif и пересобрать сайт.
 * Порядок — по имени файла (01.jpg, 02.jpg, ...).
 */
function getGalleryPhotos(): string[] {
  const dir = path.join(process.cwd(), "public", "images", "gallery");
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/images/gallery/${f}`);
  } catch {
    return [];
  }
}

export default function Page() {
  const photos = getGalleryPhotos();
  return (
    <>
      <ShapeDefs />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
      >
        ↓
      </a>
      <Header />
      <Main>
        <Hero />
        <About />
        <Groups />
        <Food />
        <Gallery photos={photos} />
        <Documents />
        <Contacts />
      </Main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
