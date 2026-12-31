"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  Battery,
  Camera,
  CircuitBoard,
  Cpu,
  DatabaseBackup,
  Droplets,
  LockKeyhole,
  PlugZap,
  RefreshCw,
  ScanFace,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PHONE_BOXES,
  SOURCE_HEIGHT,
  SOURCE_WIDTH,
  WATERMARK_BOXES,
  type Box,
} from "./phone-scroll-data";

const FRAME_COUNT = 360;
const MAX_CONCURRENT = 8;

const frameUrl = (index: number) =>
  `/phone-scroll/frame-${String(index + 1).padStart(3, "0")}.webp`;

const CARD_ICONS: LucideIcon[] = [
  ScanFace,
  CircuitBoard,
  Cpu,
  DatabaseBackup,
  Battery,
  RefreshCw,
];

const BALLOON_ICONS: LucideIcon[] = [
  Smartphone,
  Battery,
  Camera,
  Smartphone,
  PlugZap,
  Cpu,
  Droplets,
  LockKeyhole,
  ArrowDown,
];

type BalloonVariant = "tab" | "card" | "outro";

interface BalloonSegment {
  start: number;
  end: number;
  copyIndex: number;
  variant: BalloonVariant;
  topOffset?: boolean;
}

const BALLOON_SEGMENTS: readonly BalloonSegment[] = [
  { start: 0, end: 52, copyIndex: 0, variant: "tab" },
  { start: 62, end: 69, copyIndex: 1, variant: "card" },
  { start: 70, end: 77, copyIndex: 2, variant: "card" },
  { start: 78, end: 86, copyIndex: 3, variant: "card" },
  { start: 271, end: 279, copyIndex: 4, variant: "card", topOffset: true },
  { start: 280, end: 287, copyIndex: 5, variant: "card", topOffset: true },
  { start: 288, end: 295, copyIndex: 6, variant: "card", topOffset: true },
  { start: 296, end: 304, copyIndex: 7, variant: "card", topOffset: true },
  { start: 308, end: 359, copyIndex: 8, variant: "outro" },
];

interface CardConfig {
  itemIndex: number;
  start: number;
  end: number;
  side: "left" | "right";
  y: number;
}

const CARD_CONFIG: readonly CardConfig[] = [
  { itemIndex: 0, start: 4, end: 60, side: "left", y: 0.24 },
  { itemIndex: 1, start: 68, end: 164, side: "right", y: 0.3 },
  { itemIndex: 2, start: 150, end: 232, side: "left", y: 0.52 },
  { itemIndex: 3, start: 218, end: 272, side: "right", y: 0.54 },
  { itemIndex: 4, start: 286, end: 346, side: "left", y: 0.42 },
  { itemIndex: 5, start: 318, end: 356, side: "right", y: 0.34 },
];

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

interface CardItem {
  title: string;
  subtitle: string;
  tech: string;
  quality: string;
}

function OverlayCard({
  item,
  icon: Icon,
  side,
}: {
  item: CardItem;
  icon: LucideIcon;
  side: "left" | "right";
}) {
  return (
    <div className="flex w-max items-center">
      {side === "right" && (
        <div className="hidden items-center md:flex" aria-hidden="true">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 ring-4 ring-blue-600/10" />
          <span className="h-px w-9 bg-zinc-300" />
        </div>
      )}

      <div className="relative overflow-hidden rounded-[24px] border border-zinc-200/70 bg-white/80 p-3.5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.4)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/90" />
        <div className="relative flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F5F7FA] text-blue-600 ring-1 ring-inset ring-zinc-900/5">
            <Icon size={18} strokeWidth={1.8} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[13px] font-semibold leading-none tracking-[-0.02em] text-zinc-900">
                {item.title}
              </h3>
              {item.quality && (
                <span className="rounded-full bg-blue-600/10 px-2 py-0.5 text-[8.5px] font-bold uppercase leading-none tracking-[0.14em] text-blue-700">
                  {item.quality}
                </span>
              )}
            </div>
            <p className="mt-1.5 max-w-[200px] text-[11.5px] font-normal leading-snug tracking-[-0.005em] text-zinc-500">
              {item.subtitle}
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-blue-600/70" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                {item.tech}
              </span>
            </div>
          </div>
        </div>
      </div>

      {side === "left" && (
        <div className="hidden items-center md:flex" aria-hidden="true">
          <span className="h-px w-9 bg-zinc-300" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 ring-4 ring-blue-600/10" />
        </div>
      )}
    </div>
  );
}

export default function PhoneScrollVideo() {
  const { t } = useLanguage();
  const copy = t("showcase");
  const items = copy.items as CardItem[];
  const balloons = copy.balloon as { eyebrow: string; title: string; subtitle: string }[];

  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetFrameRef = useRef(0);
  const rafRef = useRef(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const balloonRef = useRef<HTMLDivElement>(null);
  const lastSegmentRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [balloonSegment, setBalloonSegment] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let disposed = false;

    const nearestLoadedFrame = (index: number) => {
      const frames = framesRef.current;
      if (frames[index]) return frames[index];
      for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
        const prev = frames[index - offset];
        if (prev) return prev;
        const next = frames[index + offset];
        if (next) return next;
      }
      return null;
    };

    const draw = () => {
      const img = nearestLoadedFrame(targetFrameRef.current);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      const scale = Math.max(
        pixelWidth / img.naturalWidth,
        pixelHeight / img.naturalHeight
      );
      const drawWidth = img.naturalWidth * scale;
      const drawHeight = img.naturalHeight * scale;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, pixelWidth, pixelHeight);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(
        img,
        (pixelWidth - drawWidth) / 2,
        (pixelHeight - drawHeight) / 2,
        drawWidth,
        drawHeight
      );
    };

    const updateOverlay = (frame: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const scale = Math.max(width / SOURCE_WIDTH, height / SOURCE_HEIGHT);
      const offsetX = (width - SOURCE_WIDTH * scale) / 2;
      const offsetY = (height - SOURCE_HEIGHT * scale) / 2;

      const mapBox = (box: Box) => ({
        x: offsetX + box[0] * scale,
        y: offsetY + box[1] * scale,
        w: box[2] * scale,
        h: box[3] * scale,
      });

      const phone = mapBox(PHONE_BOXES[frame] ?? PHONE_BOXES[0]);
      const compactScale = width < 640 ? 0.74 : width < 1024 ? 0.88 : 1;

      CARD_CONFIG.forEach((cfg, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        if (frame < cfg.start || frame > cfg.end) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          return;
        }

        const fadeIn = smoothstep(cfg.start, cfg.start + 14, frame);
        const fadeOut = 1 - smoothstep(cfg.end - 14, cfg.end, frame);
        const alpha = Math.min(fadeIn, fadeOut);
        if (alpha <= 0.001) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          return;
        }

        const unscaledWidth = el.offsetWidth;
        const unscaledHeight = el.offsetHeight;
        const cardScale =
          compactScale * (0.93 + 0.07 * fadeIn) * (0.97 + 0.03 * fadeOut);
        const scaledWidth = unscaledWidth * cardScale;
        const scaledHeight = unscaledHeight * cardScale;

        const float = Math.sin(frame * 0.09 + i * 1.9) * 4.5;
        const anchorY = phone.y + phone.h * cfg.y + float;

        let x =
          cfg.side === "left"
            ? phone.x - scaledWidth + 6
            : phone.x + phone.w - 6;
        const margin = 10;
        x = Math.min(
          Math.max(x, margin),
          Math.max(margin, width - scaledWidth - margin)
        );

        const slideDir = cfg.side === "left" ? 1 : -1;
        x += (1 - fadeIn) * 16 * slideDir;

        const y = anchorY - scaledHeight / 2;

        el.style.visibility = "visible";
        el.style.opacity = alpha.toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) scale(${cardScale.toFixed(3)})`;
      });

      const balloon = balloonRef.current;
      if (!balloon) return;

      const wm = WATERMARK_BOXES[frame];
      const segmentIndex = wm
        ? BALLOON_SEGMENTS.findIndex(
            (segment) => frame >= segment.start && frame <= segment.end
          )
        : -1;
      const activeIndex = segmentIndex >= 0 ? segmentIndex : null;
      if (activeIndex !== lastSegmentRef.current) {
        lastSegmentRef.current = activeIndex;
        setBalloonSegment(activeIndex);
      }

      if (!wm || activeIndex === null) {
        balloon.style.opacity = "0";
        balloon.style.visibility = "hidden";
        return;
      }

      const segment = BALLOON_SEGMENTS[activeIndex];
      const rect = mapBox(wm);
      const isTab = segment.variant === "tab";
      const isOutro = segment.variant === "outro";
      const pad = isTab ? 10 : 14;
      const minWidth = isTab ? 54 : isOutro ? 300 : 190;
      const minHeight = isTab ? 190 : isOutro ? 96 : segment.topOffset ? 176 : 150;

      const balloonWidth = Math.min(
        width,
        Math.max(minWidth, rect.w + pad * 2)
      );
      const balloonHeight = Math.min(
        height,
        Math.max(minHeight, rect.h + pad * 2)
      );

      const centerX = rect.x + rect.w / 2;
      const centerY = rect.y + rect.h / 2;

      let left = centerX - balloonWidth / 2;
      let top = centerY - balloonHeight / 2;
      left = Math.min(Math.max(left, 0), Math.max(0, width - balloonWidth));
      top = Math.min(Math.max(top, 0), Math.max(0, height - balloonHeight));

      balloon.style.width = `${balloonWidth.toFixed(1)}px`;
      balloon.style.height = `${balloonHeight.toFixed(1)}px`;
      balloon.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(
        1
      )}px, 0)`;
      balloon.style.visibility = "visible";
      balloon.style.opacity = "1";
    };

    const updateFromScroll = () => {
      rafRef.current = 0;
      const viewport = canvas.clientHeight || window.innerHeight;
      const scrollable = Math.max(1, section.offsetHeight - viewport);
      const progress = Math.min(
        1,
        Math.max(0, -section.getBoundingClientRect().top / scrollable)
      );
      const frame = Math.round(progress * (FRAME_COUNT - 1));
      if (frame !== targetFrameRef.current) {
        targetFrameRef.current = frame;
        draw();
        updateOverlay(frame);
      }
    };

    const requestUpdate = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(updateFromScroll);
      }
    };

    const loadFrame = (index: number) =>
      new Promise<void>((resolve) => {
        if (framesRef.current[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (disposed) {
            resolve();
            return;
          }
          framesRef.current[index] = img;
          if (index === 0) {
            draw();
            setReady(true);
          }
          if (Math.abs(index - targetFrameRef.current) <= 2) {
            draw();
            if (index === 0) updateOverlay(targetFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(index);
      });

    const preloadAll = async () => {
      let next = 1;
      const worker = async () => {
        while (!disposed) {
          const index = next;
          next += 1;
          if (index >= FRAME_COUNT) return;
          await loadFrame(index);
        }
      };
      await Promise.all(
        Array.from({ length: MAX_CONCURRENT }, () => worker())
      );
    };

    const resizeObserver = new ResizeObserver(() => {
      draw();
      updateOverlay(targetFrameRef.current);
    });
    resizeObserver.observe(canvas);

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    void document.fonts?.ready.then(() => {
      if (!disposed) updateOverlay(targetFrameRef.current);
    });

    void loadFrame(0).then(() => {
      if (!disposed) {
        updateFromScroll();
        updateOverlay(targetFrameRef.current);
        void preloadAll();
      }
    });

    return () => {
      disposed = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  const balloonInfo =
    balloonSegment !== null ? BALLOON_SEGMENTS[balloonSegment] : null;
  const balloonCopy = balloons[balloonInfo?.copyIndex ?? 0] ?? balloons[0];
  const balloonVariant: BalloonVariant = balloonInfo?.variant ?? "card";
  const isTabBalloon = balloonVariant === "tab";
  const isWideBalloon = balloonVariant === "outro";
  const isTopOffsetBalloon = balloonInfo?.topOffset === true;
  const BalloonIcon = BALLOON_ICONS[balloonInfo?.copyIndex ?? 0] ?? Smartphone;

  return (
    <div
      ref={sectionRef}
      className="relative h-[500vh] w-full max-w-full bg-white"
    >
      <h2 className="sr-only">{copy.srTitle}</h2>
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-white">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`block h-full w-full select-none transition-opacity duration-300 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden">
          {CARD_CONFIG.map((cfg, i) => {
            const item = items[cfg.itemIndex];
            const Icon = CARD_ICONS[cfg.itemIndex];
            if (!item || !Icon) return null;
            return (
              <div
                key={cfg.itemIndex}
                ref={(node) => {
                  cardRefs.current[i] = node;
                }}
                className="pointer-events-none absolute left-0 top-0 z-20 origin-top-left opacity-0 will-change-transform"
                style={{ visibility: "hidden" }}
              >
                <OverlayCard item={item} icon={Icon} side={cfg.side} />
              </div>
            );
          })}

          <div
            ref={balloonRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 opacity-0 will-change-transform"
            style={{ visibility: "hidden" }}
          >
            <div className="relative h-full w-full">
              <div
                className={`absolute inset-0 z-10 overflow-hidden border border-zinc-200/80 bg-white text-zinc-900 shadow-[0_28px_70px_-28px_rgba(15,23,42,0.45),0_10px_24px_-14px_rgba(15,23,42,0.18)] ${
                  isTabBalloon ? "rounded-[24px]" : "rounded-[28px]"
                }`}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white" />
                <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-8 h-24 w-24 rounded-full bg-zinc-900/[0.04] blur-2xl" />
                {isTabBalloon ? (
                  <div className="relative flex h-full w-full items-center justify-center px-1.5 py-4">
                    <span
                      key={balloonSegment ?? "idle"}
                      className="balloon-content-pop [writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-[11px] font-semibold leading-none tracking-[0.02em] text-zinc-800"
                    >
                      {balloonCopy.title}
                    </span>
                  </div>
                ) : (
                  <div
                    className={`relative flex h-full w-full items-center justify-center px-4 ${
                      isTopOffsetBalloon ? "pb-3 pt-12" : "py-3"
                    }`}
                  >
                    <div
                      key={balloonSegment ?? "idle"}
                      className={`balloon-content-pop flex w-full items-center justify-center ${
                        isWideBalloon
                          ? "gap-3.5"
                          : "flex-col gap-2.5 text-center"
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F5F7FA] text-blue-600 ring-1 ring-inset ring-zinc-900/5">
                        <BalloonIcon size={19} strokeWidth={1.9} />
                      </span>
                      <span
                        className={`flex min-w-0 flex-col ${
                          isWideBalloon ? "items-start" : "items-center"
                        }`}
                      >
                        {balloonCopy.eyebrow ? (
                          <span className="inline-flex items-center rounded-full bg-blue-600/10 px-2 py-0.5 text-[8.5px] font-bold uppercase leading-none tracking-[0.16em] text-blue-700">
                            {balloonCopy.eyebrow}
                          </span>
                        ) : null}
                        <span
                          className={`${
                            balloonCopy.eyebrow ? "mt-1" : ""
                          } text-[15px] font-semibold leading-tight tracking-[-0.025em] text-zinc-900`}
                        >
                          {balloonCopy.title}
                        </span>
                        {balloonCopy.subtitle ? (
                          <span className="mt-0.5 text-[11.5px] font-normal leading-snug tracking-[-0.005em] text-zinc-500">
                            {balloonCopy.subtitle}
                          </span>
                        ) : null}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {!isTabBalloon && (
                <>
                  <div
                    className="absolute left-1/2 top-full z-0 h-5 w-5 -translate-x-1/2 -translate-y-2.5 rotate-45 rounded-[4px] border-b border-r border-zinc-200/80 bg-white"
                    aria-hidden="true"
                  />

                  <span className="balloon-bubble absolute -right-2 top-[12%] h-3.5 w-3.5 rounded-full border border-zinc-200/70 bg-white shadow-[0_6px_16px_rgba(15,23,42,0.14)]" />
                  <span
                    className="balloon-bubble absolute -left-2 bottom-[20%] h-2.5 w-2.5 rounded-full border border-zinc-200/70 bg-white shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
                    style={{ animationDelay: "0.9s" }}
                  />
                  <span
                    className="balloon-bubble absolute right-[-10px] top-[62%] h-2 w-2 rounded-full bg-blue-600/80 shadow-[0_4px_10px_rgba(37,99,235,0.3)]"
                    style={{ animationDelay: "1.7s" }}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
