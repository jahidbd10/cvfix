import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCcw, Eye } from 'lucide-react';
import type { ResumeDocument } from '../types/resume';
import { ResumeTemplateRenderer } from '../templates/TemplateRegistry';
import { DownloadButtons } from './DownloadButtons';

// A4 dimensions at 96 DPI: 210mm = 793.7px, 297mm = 1122.5px
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

interface ResumePreviewProps {
  resume: ResumeDocument;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.68);
  const [autoFit, setAutoFit] = useState<boolean>(true);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [pageCount, setPageCount] = useState<number>(1);
  const [previewOnly, setPreviewOnly] = useState<boolean>(false);

  // Fit-to-width auto calculation
  useEffect(() => {
    if (!autoFit || !containerRef.current) return;
    const updateScale = () => {
      if (!containerRef.current) return;
      const availableW = containerRef.current.clientWidth - 40;
      const fitted = Math.max(0.35, Math.min(1.0, availableW / A4_WIDTH_PX));
      setZoom(Number(fitted.toFixed(2)));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [autoFit]);

  // Measure content height to show multi-page count & page break lines
  useEffect(() => {
    if (!contentRef.current) return;
    const measure = () => {
      if (!contentRef.current) return;
      const h = contentRef.current.scrollHeight;
      const pages = Math.max(1, Math.ceil((h - 8) / A4_HEIGHT_PX));
      setPageCount(pages);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(contentRef.current);
    return () => ro.disconnect();
  }, [resume]);

  const handleZoomIn = () => {
    setAutoFit(false);
    setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(2))));
  };

  const handleZoomOut = () => {
    setAutoFit(false);
    setZoom((z) => Math.max(0.35, Number((z - 0.1).toFixed(2))));
  };

  const handleFit = () => {
    setAutoFit(true);
  };

  const totalHeightPx = pageCount * A4_HEIGHT_PX;

  const renderPaper = (scale: number) => (
    <div
      style={{
        width: `${A4_WIDTH_PX * scale}px`,
        height: `${totalHeightPx * scale}px`,
      }}
      className="relative mx-auto shrink-0"
    >
      <div
        className="resume-paper bg-white origin-top-left relative"
        style={{
          width: `${A4_WIDTH_PX}px`,
          minHeight: `${totalHeightPx}px`,
          transform: `scale(${scale})`,
        }}
      >
        <div ref={contentRef} className="relative">
          <ResumeTemplateRenderer resume={resume} />
        </div>

        {/* Visual page break guides & page numbers */}
        {Array.from({ length: pageCount }).map((_, idx) => {
          const pageNum = idx + 1;
          const breakTop = pageNum * A4_HEIGHT_PX;
          return (
            <React.Fragment key={pageNum}>
              {resume.designSettings.showPageNumbers && (
                <div
                  className="absolute right-8 text-[10px] text-slate-400 pointer-events-none tabular-nums"
                  style={{ top: `${breakTop - 26}px` }}
                >
                  Page {pageNum} of {pageCount}
                </div>
              )}
              {pageNum < pageCount && (
                <div
                  className="absolute left-0 right-0 pointer-events-none flex items-center"
                  style={{ top: `${breakTop}px` }}
                >
                  <div className="w-full border-t-2 border-dashed border-blue-300/80" />
                  <span className="absolute right-3 -top-3 bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 text-[10px] font-medium rounded">
                    Page {pageNum + 1}
                  </span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-slate-100">
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums">
          <span className="font-medium text-slate-900">A4 Preview</span>
          <span aria-hidden="true">·</span>
          <span>
            {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{Math.round(zoom * 100)}%</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleFit}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              autoFit
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <RotateCcw className="w-3 h-3" />
            <span>Fit</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewOnly((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              previewOnly
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{previewOnly ? 'Exit Mode' : 'Preview Mode'}</span>
          </button>
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            aria-label="Fullscreen preview"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>
      </div>

      {/* Scrollable A4 Canvas */}
      <div
        ref={containerRef}
        className={`flex-1 overflow-auto p-5 ${previewOnly ? 'bg-slate-800' : 'bg-slate-100'}`}
      >
        {renderPaper(zoom)}
      </div>

      {/* Fullscreen Preview Modal */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/90 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen resume preview"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-white border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-900 text-sm">{resume.title}</span>
              <span className="text-xs text-slate-500 tabular-nums">
                {pageCount} {pageCount === 1 ? 'Page' : 'Pages'} · A4 Format
              </span>
            </div>
            <div className="flex items-center gap-3">
              <DownloadButtons resume={resume} compact />
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-6 sm:p-10">
            {renderPaper(0.95)}
          </div>
        </div>
      )}
    </div>
  );
};
