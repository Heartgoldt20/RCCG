"use client";

import { useRef } from "react";

/** Opens an event flyer in a pop-up on the same page instead of a new tab. */
export default function FlyerButton({ src, title }: { src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className="flyerButton" onClick={() => dialog.current?.showModal()}><img src={src} alt="" loading="lazy" /><span>View the flyer</span></button>
    <dialog ref={dialog} className="flyerDialog" aria-label={`${title} flyer`} onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}>
      <img src={src} alt={`${title} flyer`} />
      <button type="button" className="flyerClose" aria-label="Close flyer" onClick={() => dialog.current?.close()}>×</button>
    </dialog>
  </>;
}
