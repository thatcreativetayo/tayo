"use client";

import * as React from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01FreeIcons,
  ArrowRight01FreeIcons,
  Cancel01FreeIcons,
} from "@hugeicons/core-free-icons";
import { SCROLL_LOCK_EVENT, SCROLL_UNLOCK_EVENT } from "@/lib/scroll-lock";

export type ImageLightboxItem = {
  src: string;
  alt?: string;
};

type ImageLightboxProps = {
  images: ImageLightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange?: (index: number) => void;
  label?: string;
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

const subscribeToClient = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ImageLightbox({
  images,
  index,
  onClose,
  onIndexChange,
  label = "Design preview",
}: ImageLightboxProps) {
  const reduceMotion = useReducedMotion();
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const returnFocusRef = React.useRef<HTMLElement | null>(null);
  const titleId = React.useId();
  const mounted = React.useSyncExternalStore(
    subscribeToClient,
    getClientSnapshot,
    getServerSnapshot,
  );

  const open = index !== null && images.length > 0;
  const current =
    index === null
      ? 0
      : Math.min(Math.max(index, 0), Math.max(images.length - 1, 0));
  const image = open ? images[current] : null;
  const canNavigate = open && images.length > 1 && Boolean(onIndexChange);

  // Lock the page behind the overlay and return focus to the tile on close.
  React.useEffect(() => {
    if (!open) return;

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const body = document.body;
    const scrollY = window.scrollY;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    window.dispatchEvent(new Event(SCROLL_LOCK_EVENT));

    closeRef.current?.focus();

    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.left = previous.left;
      body.style.right = previous.right;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      window.scrollTo(0, scrollY);
      window.dispatchEvent(new Event(SCROLL_UNLOCK_EVENT));
      returnFocusRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Escape closes, arrows move between designs, Tab stays inside the overlay.
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      const step =
        event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;

      if (step !== 0 && canNavigate) {
        event.preventDefault();
        onIndexChange?.((current + step + images.length) % images.length);
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (active === last || !dialog.contains(active))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [canNavigate, current, images.length, onClose, onIndexChange, open]);

  if (!mounted) return null;

  const move = (step: number) => {
    if (!canNavigate) return;
    onIndexChange?.((current + step + images.length) % images.length);
  };

  return createPortal(
    <AnimatePresence>
      {open && image && (
        <motion.div
          key="image-lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 focus:outline-none sm:p-8"
        >
          <h2 id={titleId} className="sr-only">
            {label}
          </h2>

          <p
            aria-hidden="true"
            className="absolute left-4 top-4 z-20 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium tabular-nums text-white/70 sm:left-6 sm:top-6"
          >
            {current + 1} / {images.length}
          </p>
          <p role="status" className="sr-only">
            Image {current + 1} of {images.length}
          </p>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute right-4 top-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,transform] duration-200 hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:active:scale-100 sm:right-6 sm:top-6"
          >
            <HugeiconsIcon
              icon={Cancel01FreeIcons}
              size={20}
              strokeWidth={1.8}
            />
          </button>

          <motion.div
            className="relative h-[calc(100dvh-8rem)] w-full max-w-[1400px]"
            onClick={(event) => event.stopPropagation()}
            initial={
              reduceMotion ? false : { opacity: 0, scale: 0.985 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt ?? label}
              fill
              sizes="100vw"
              quality={75}
              priority
              className="object-contain"
            />
          </motion.div>

          {canNavigate && (
            <>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous design"
                className="absolute left-3 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:left-6"
              >
                <HugeiconsIcon
                  icon={ArrowLeft01FreeIcons}
                  size={22}
                  strokeWidth={1.8}
                />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next design"
                className="absolute right-3 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:right-6"
              >
                <HugeiconsIcon
                  icon={ArrowRight01FreeIcons}
                  size={22}
                  strokeWidth={1.8}
                />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default ImageLightbox;
