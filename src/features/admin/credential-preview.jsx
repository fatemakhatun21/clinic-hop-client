import { Dialog } from "@base-ui/react/dialog";
import { RotateCw, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { Button } from "@/components/ui/button";

export function CredentialPreview({ path, file, version }) {
  const title = file === "license" ? "Medical license" : "Qualification certificate";
  const [open, setOpen] = useState(false);
  return <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Trigger render={<Button variant="outline" />}>Review {file}</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-60 bg-black/65" />
      <Dialog.Popup className="fixed top-1/2 left-1/2 z-70 flex h-[92dvh] w-[95vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-auto rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-xl sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
          <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
          <Dialog.Close render={<Button variant="outline" size="icon" aria-label="Close preview" />}><X /></Dialog.Close>
        </div>
        <Dialog.Description className="text-sm text-muted-foreground">Private document · Admin review only</Dialog.Description>
        {open && <Scan title={title} endpoint={"/api/admin/" + path + "/" + file + "?version=" + encodeURIComponent(version)} />}
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>;
}

function Scan({ title, endpoint }) {
  const [url, setUrl] = useState("");
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [angle, setAngle] = useState(0);
  const viewport = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let objectUrl;
    async function load() {
      const response = await authenticatedFetch(endpoint, { signal });
      if (!response.ok || response.headers.get("content-type") !== "image/jpeg") throw new Error();
      const blob = await response.blob();
      if (signal.aborted) return;
      objectUrl = URL.createObjectURL(blob);
      setUrl(objectUrl);
    }
    load().catch(() => { if (!signal.aborted) setFailed(true); });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [endpoint]);

  useEffect(() => {
    const box = viewport.current;
    if (box) box.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2);
  }, [zoom, angle]);

  if (failed) return <p role="alert">Unable to open this scan. Close the preview and refresh the application.</p>;
  if (!url) return <p role="status">Loading document…</p>;
  const sideways = angle % 180 !== 0;
  return <>
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl bg-background p-2">
      <Button variant="outline" size="icon" aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - 0.5)}><ZoomOut /></Button>
      <span className="w-12 text-center text-sm tabular-nums" aria-live="polite">{zoom * 100}%</span>
      <Button variant="outline" size="icon" aria-label="Zoom in" disabled={zoom === 4} onClick={() => setZoom(zoom + 0.5)}><ZoomIn /></Button>
      <Button variant="outline" size="icon" aria-label="Rotate clockwise" onClick={() => setAngle((angle + 90) % 360)}><RotateCw /></Button>
      <Button variant="outline" onClick={() => setZoom(1)}>Fit</Button>
    </div>
    <div ref={viewport} role="region" aria-label="Scrollable document" tabIndex={0}
      className="min-h-36 flex-1 overflow-auto overscroll-contain rounded-xl border border-border bg-muted">
      <div className="relative overflow-hidden [container-type:size]" style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
        <Image unoptimized src={url} alt={title} width={1600} height={1600} draggable={false} onError={() => setFailed(true)}
          className="absolute top-1/2 left-1/2 max-w-none object-contain"
          style={{ width: sideways ? "100cqh" : "100%", height: sideways ? "100cqw" : "100%",
            transform: "translate(-50%, -50%) rotate(" + angle + "deg)" }} />
      </div>
    </div>
  </>;
}
