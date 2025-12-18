"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type SearchResult = {
  id: string | number;
  type: "product" | "category" | string;
  slug: string;
  name: string;
  productName?: string;
  imageUrl?: string;
  category?: { id?: string | number; name?: string } | null;
};

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const target = e.target as HTMLElement;
      if (containerRef.current === target) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", onClick);
    }
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  useEffect(() => {
    if (!query) return;

    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (!res.ok) {
          setIsLoading(false);
          return;
        }
        const data = await res.json();
        setResults((data.results as SearchResult[]) || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      // Blocks body scroll when the modal is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div ref={containerRef}>
      {/* Desktop trigger with modern glassmorphism */}
      <button
        aria-label="Open search"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="group hidden items-center gap-3 rounded-full border border-gray-200 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-sm transition-all hover:border-gray-300 hover:shadow-md focus:ring-2 focus:ring-black/5 focus:outline-none md:flex"
      >
        <svg
          className="h-4 w-4 text-gray-400 transition-colors group-hover:text-gray-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <span className="text-sm text-gray-500 group-hover:text-gray-700">
          Buscar produtos...
        </span>
      </button>

      {/* Mobile trigger */}
      <button
        aria-label="Open search"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex items-center justify-center rounded-full border border-gray-200 bg-white p-2.5 shadow-sm transition-all hover:border-gray-300 hover:shadow-md focus:ring-2 focus:ring-black/5 focus:outline-none md:hidden"
      >
        <svg
          className="h-5 w-5 text-gray-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </button>

      {/* Modal overlay with animation - centralizado usando Portal */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={containerRef}
            className="animate-in fade-in fixed inset-0 z-9999 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm duration-200"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              margin: 0,
              padding: "1rem",
            }}
          >
            <div className="animate-in zoom-in-95 w-full max-w-2xl duration-300">
              {/* Search container with modern card design */}
              <div className="flex max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
                {/* Search input area */}
                <div className="flex shrink-0 items-center gap-3 border-b border-gray-100 px-4 py-4">
                  <svg
                  className="h-5 w-5 shrink-0 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>

                  <input
                    ref={inputRef}
                    aria-label="Pesquisar produtos"
                    className="w-full bg-transparent text-base text-gray-900 placeholder-gray-400 outline-none"
                    placeholder="Buscar produto ou categoria"
                    value={query}
                    onChange={(e) => {
                      const v = e.target.value;
                      setQuery(v);
                      if (!v) setResults([]);
                    }}
                  />

                  <div className="flex shrink-0 items-center gap-2">
                    {isLoading && (
                      <div className="h-5 w-5">
                        <svg
                          className="h-5 w-5 animate-spin text-gray-400"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                            className="opacity-25"
                          />
                          <path
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                    )}

                    <button
                      aria-label="Close search"
                      onClick={() => setOpen(false)}
                      className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Results area */}
                <div className="min-h-0 flex-1 overflow-y-auto">
                  {!query ? (
                    <div className="p-8 text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                        <svg
                          className="h-6 w-6 text-gray-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.35-4.35" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-500">
                        Digite para buscar produtos e categorias
                      </p>
                    </div>
                  ) : results.length === 0 && !isLoading ? (
                    <div className="p-8 text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                        <svg
                          className="h-6 w-6 text-gray-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.35-4.35" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-gray-900">
                        Nenhum resultado encontrado
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Tente buscar por outro termo
                      </p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-gray-100 p-2">
                      {results.map((r) => {
                      const variantName = (r.name || "").toLowerCase().trim();
                      const productName = (r.productName || "")
                        .toLowerCase()
                        .trim();
                      const showProductName =
                        r.productName &&
                        productName !== variantName &&
                        !variantName.includes(productName);

                      return (
                        <li key={`${r.type}-${r.id}`}>
                          {r.type === "product" ? (
                            <Link
                              href={`/product-variant/${r.slug}`}
                              className="group block rounded-lg px-3 py-3 transition-colors hover:bg-gray-50"
                              onClick={() => setOpen(false)}
                            >
                              <div className="flex items-center gap-4">
                                {r.imageUrl ? (
                                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    <Image
                                      src={r.imageUrl}
                                      alt={r.name}
                                      width={56}
                                      height={56}
                                      className="h-full w-full object-cover transition-transform group-hover:scale-110"
                                    />
                                  </div>
                                ) : (
                                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50">
                                    <svg
                                      className="h-6 w-6 text-gray-300"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    >
                                      <rect
                                        x="3"
                                        y="3"
                                        width="18"
                                        height="18"
                                        rx="2"
                                        ry="2"
                                      />
                                      <circle cx="8.5" cy="8.5" r="1.5" />
                                      <polyline points="21 15 16 10 5 21" />
                                    </svg>
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  <div className="truncate text-sm font-medium text-gray-900 group-hover:text-black">
                                    {r.name}
                                  </div>
                                  {showProductName && (
                                    <div className="mt-0.5 truncate text-xs text-gray-500">
                                      {r.productName}
                                    </div>
                                  )}
                                  {r.category && (
                                    <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                                      <svg
                                        className="h-3 w-3"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      >
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                      </svg>
                                      <span className="truncate">
                                        {r.category.name}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <svg
                                  className="h-5 w-5 shrink-0 text-gray-300 transition-transform group-hover:translate-x-1"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </div>
                            </Link>
                          ) : (
                            <Link
                              href={`/category/${r.slug}`}
                              className="group block rounded-lg px-3 py-3 transition-colors hover:bg-gray-50"
                              onClick={() => setOpen(false)}
                            >
                              <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-linear-to-br from-gray-50 to-gray-100">
                                  <svg
                                    className="h-6 w-6 text-gray-400"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                  </svg>
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="truncate text-sm font-medium text-gray-900 group-hover:text-black">
                                    {r.name}
                                  </div>
                                  <div className="mt-0.5 text-xs text-gray-400">
                                    Categoria
                                  </div>
                                </div>
                                <svg
                                  className="h-5 w-5 shrink-0 text-gray-300 transition-transform group-hover:translate-x-1"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </div>
                            </Link>
                          )}
                        </li>
                      );
                      })}
                    </ul>
                  )}
                </div>

                {/* Footer hint */}
                {results.length > 0 && (
                  <div className="shrink-0 border-t border-gray-100 bg-gray-50 px-4 py-3">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Use as setas ↑↓ para navegar</span>
                      <span>Enter para selecionar</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
