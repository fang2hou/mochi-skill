import { Attachment } from "../../registry/ui/attachment";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./attachment.css";

const texts = defineTexts({
  ja: { photo: "花見.jpg", file: "会場の見積.pdf" },
  zh: { photo: "春游合影.jpg", file: "场地报价.pdf" },
  en: { photo: "Picnic.jpg", file: "Venue quote.pdf" },
});

// A hill under the sun.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#a9cbd6" d="M0 0h64v64H0z"/><circle cx="45" cy="19" r="8" fill="#fbe7a8"/><path fill="#7fae8c" d="M0 46c14-18 26-18 38-6s18 8 26 2v22H0z"/><path fill="#4f8066" d="M0 56c18-10 40-8 64 0v8H0z"/></svg>',
)}`;

export default function AttachmentScene() {
  const t = useTexts(texts);
  const beat = useBeats(1300);
  return (
    <Scene name="attachment" beat={beat} ground="desk">
      <div className="pv-papers">
        <Attachment name={t.photo} bytes={2_400_000} thumbnail={picture} />
        <Attachment name={t.file} bytes={186_000} />
      </div>
    </Scene>
  );
}
