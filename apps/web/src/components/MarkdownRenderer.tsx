/**
 * @fileoverview Markdown rendering component with syntax highlighting and security sanitization.
 *
 * This component provides:
 * - ReactMarkdown-based rendering with custom styling
 * - Syntax highlighting for code blocks using PrismLight
 * - Copy-to-clipboard functionality for code blocks
 * - XSS protection via DOMPurify sanitization
 * - GFM (GitHub Flavored Markdown) support
 *
 * Custom renderers are provided for all common markdown elements including:
 * headings, paragraphs, lists, tables, blockquotes, code blocks, links, and images.
 *
 * @module components/MarkdownRenderer
 * @see {@link sanitizeHtml} for XSS protection
 * @see {@link copyToClipboard} for clipboard functionality
 */
import React, { useState, useCallback, memo, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import * as motion from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { copyToClipboard } from "../lib/export";
import { sanitizeHtml } from "../lib/security";
import {
  ARIA_ATOMIC_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  FRAMER_TYPE,
  DATA_BOOLEAN_VALUES,
  HTML_LINK_TARGETS,
  HTML_LINK_RELS,
} from "@blueprint/shared/config";
import { COPY_STATE_VALUES } from "@blueprint/shared";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  TIMEOUTS,
  ACCESSIBILITY_LABELS,
  SPRING_CONFIG,
  HOVER_SCALE,
  TAP_SCALE,
  MARKDOWN_COPY_LABELS,
  FOCUS_ANNOUNCER,
} from "../config/constants";
import { MARKDOWN, ICON } from "../config/styles";
import { HeadingAnchor } from "./HeadingAnchor";
import { Icon } from "./Icon";
import { generateSlug, childrenToText } from "../utils/slug";
import { getScrollBehavior } from "../utils/scroll";
import type { Components } from "react-markdown";
import { SVG_ICON_DEFAULTS, ICON_PATHS } from "@blueprint/shared/config";
import { ANIMATE_PRESENCE_MODES } from "@blueprint/shared/config";
import { HTML_LOADING_VALUES, HTML_DECODING_VALUES, TAB_INDEX_IDL } from "@blueprint/shared/config";

/**
 * Props for the MarkdownRenderer component.
 */
export interface MarkdownRendererProps {
  /** The markdown content to render */
  content: string;
  /** Optional CSS class name to apply to the container */
  className?: string;
}

/**
 * Header component for code blocks with language label and copy button.
 * Displays the programming language and provides one-click copy functionality.
 *
 * @param props - Component props
 * @param props.language - The programming language for syntax highlighting
 * @param props.code - The code content to copy
 */
const CodeBlockHeader = memo(function CodeBlockHeader({
  language,
  code,
}: {
  language: string;
  code: string;
}) {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [copyAnnouncement, setCopyAnnouncement] = useState("");

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(code);
    if (success) {
      setCopied(true);
      setCopyFailed(false);
      setCopyAnnouncement(ACCESSIBILITY_LABELS.MARKDOWN.COPIED);
      setTimeout(() => {
        setCopied(false);
        setCopyAnnouncement("");
      }, TIMEOUTS.COPY_FEEDBACK);
    } else {
      // Clipboard write AND the execCommand fallback both failed (permissions,
      // insecure context, private-mode restrictions). Without this branch the
      // button silently returns to idle — sighted and screen-reader users get
      // no feedback that the copy did not happen. Mirrors ErrorFallback's
      // copy-failed handling so the failure is visible and announced.
      setCopyFailed(true);
      setCopied(false);
      setCopyAnnouncement(ACCESSIBILITY_LABELS.MARKDOWN.COPY_FAILED_ANNOUNCEMENT);
      setTimeout(() => {
        setCopyFailed(false);
        setCopyAnnouncement("");
      }, TIMEOUTS.COPY_FEEDBACK);
    }
  }, [code]);

  return (
    <div
      className={MARKDOWN.CODE_HEADER}
      data-state={
        copied
          ? COPY_STATE_VALUES.COPIED
          : copyFailed
            ? COPY_STATE_VALUES.FAILED
            : COPY_STATE_VALUES.IDLE
      }
      data-copy-state={
        copied
          ? COPY_STATE_VALUES.COPIED
          : copyFailed
            ? COPY_STATE_VALUES.FAILED
            : COPY_STATE_VALUES.IDLE
      }
      data-reduced-motion={reducedMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
      data-language={language}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Screen reader announcement for copy action — provides explicit
          feedback so screen reader users know the code was successfully
          copied to the clipboard. Without this, only visual users see the
          "Copied!" feedback via the button text change. */}
      <div
        className={FOCUS_ANNOUNCER.LIVE_REGION_CLASS}
        role={ARIA_ROLES.STATUS}
        aria-live={ARIA_LIVE_VALUES.ASSERTIVE}
        aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
      >
        {copyAnnouncement}
      </div>
      <span className={MARKDOWN.CODE_LANGUAGE}>{language}</span>
      <motion.button
        onClick={handleCopy}
        className={clsx(
          MARKDOWN.COPY_BUTTON_BASE,
          copied
            ? MARKDOWN.COPY_BUTTON_COPIED
            : copyFailed
              ? MARKDOWN.COPY_BUTTON_FAILED
              : isHovered
                ? MARKDOWN.COPY_BUTTON_HOVER
                : MARKDOWN.COPY_BUTTON_IDLE
        )}
        animate={{
          scale: 1,
        }}
        whileHover={reducedMotion ? undefined : HOVER_SCALE.MICRO}
        whileTap={reducedMotion ? undefined : TAP_SCALE.MICRO}
        data-state={
          copied
            ? COPY_STATE_VALUES.COPIED
            : copyFailed
              ? COPY_STATE_VALUES.FAILED
              : COPY_STATE_VALUES.IDLE
        }
        data-reduced-motion={reducedMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
        aria-label={
          copied
            ? ACCESSIBILITY_LABELS.MARKDOWN.COPIED
            : copyFailed
              ? ACCESSIBILITY_LABELS.MARKDOWN.COPY_FAILED
              : ACCESSIBILITY_LABELS.MARKDOWN.COPY_CODE
        }
        title={
          copied
            ? ACCESSIBILITY_LABELS.MARKDOWN.COPIED_TITLE
            : copyFailed
              ? ACCESSIBILITY_LABELS.MARKDOWN.COPY_FAILED_TITLE
              : ACCESSIBILITY_LABELS.MARKDOWN.COPY_CODE_TITLE
        }
      >
        <AnimatePresence mode={ANIMATE_PRESENCE_MODES.WAIT} initial={false}>
          {copied ? (
            <motion.svg
              key="check"
              className={ICON.SM}
              fill={SVG_ICON_DEFAULTS.FILL_NONE}
              stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
              viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK_ICON }}
            >
              <path
                strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_MEDIUM}
                d={ICON_PATHS.CHECKMARK}
              />
            </motion.svg>
          ) : copyFailed ? (
            <motion.svg
              key="failed"
              className={ICON.SM}
              fill={SVG_ICON_DEFAULTS.FILL_NONE}
              stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
              viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK_ICON }}
            >
              <path
                strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                d={ICON_PATHS.CLOSE}
              />
            </motion.svg>
          ) : (
            <motion.svg
              key="copy"
              className={ICON.SM}
              fill={SVG_ICON_DEFAULTS.FILL_NONE}
              stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
              viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK_ICON }}
            >
              <path
                strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                d={ICON_PATHS.COPY}
              />
            </motion.svg>
          )}
        </AnimatePresence>
        <span>
          {copied
            ? MARKDOWN_COPY_LABELS.COPIED
            : copyFailed
              ? MARKDOWN_COPY_LABELS.COPY_FAILED
              : MARKDOWN_COPY_LABELS.COPY}
        </span>
      </motion.button>
    </div>
  );
});

/**
 * Accessible name for markdown images, which are content in generated docs.
 * Falls back from alt text to the markdown title, then to a humanized
 * filename (e.g. `architecture-diagram.png` → "architecture diagram").
 * Deliberately not `alt=""` — that marks images decorative and hides them
 * from screen readers.
 */
function getImageAccessibleName(src: string, alt: string, title: string): string {
  if (alt.trim()) return alt;
  if (title.trim()) return title;
  if (!src || src.startsWith("data:")) return "";
  const basename = src.split(/[\\/]/).pop() ?? "";
  const name = basename
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return name;
}

/**
 * Main markdown renderer component with custom styling and syntax highlighting.
 *
 * Features:
 * - Sanitizes HTML content for XSS protection
 * - Memoizes sanitized content and components for performance
 * - Provides custom renderers for all markdown elements
 *
 * @param props - Component props
 * @param props.content - The markdown content to render
 * @param props.className - Optional CSS class name
 * @returns The rendered markdown content
 */
function MarkdownRendererComponent({ content, className }: MarkdownRendererProps) {
  // Memoize sanitized content to avoid unnecessary DOMPurify calls
  const sanitizedContent = useMemo(() => sanitizeHtml(content), [content]);

  // Memoize ReactMarkdown components to prevent unnecessary re-renders
  const markdownComponents = useMemo<Components>(
    () => ({
      code({
        inline,
        className,
        children,
        ...props
      }: {
        inline?: boolean;
        className?: string;
        children?: React.ReactNode;
      }) {
        const match = /language-(\w+)/.exec(className || "");
        const language = match?.[1] ?? "";
        const codeString = String(children).replace(/\n$/, "");

        return !inline && match ? (
          <div className={MARKDOWN.CODE_WRAPPER}>
            <CodeBlockHeader language={language} code={codeString} />
            <SyntaxHighlighter
              style={oneDark}
              language={language}
              PreTag="div"
              className={MARKDOWN.SYNTAX_HIGHLIGHTER}
              showLineNumbers
              wrapLines
              {...props}
            >
              {codeString}
            </SyntaxHighlighter>
          </div>
        ) : (
          <code className={clsx(MARKDOWN.INLINE_CODE, className)} {...props}>
            {children}
          </code>
        );
      },
      blockquote({ children }) {
        return <blockquote className={MARKDOWN.BLOCKQUOTE}>{children}</blockquote>;
      },
      table({ children }) {
        return (
          <div
            className={MARKDOWN.TABLE_CONTAINER}
            role={ARIA_ROLES.REGION}
            aria-label={ACCESSIBILITY_LABELS.MARKDOWN.TABLE_REGION}
            // Rows contain no focusable cells, so Tab never enters this
            // overflow-x-auto container on its own: an overflowing table
            // (wide columns, 200% zoom, narrow viewport) was unscrollable
            // by keyboard (WCAG 2.1.1). tabIndex=0 makes the region itself a
            // tab stop so arrow keys scroll it — same pattern as the
            // KeyboardShortcutsModal shortcut list region.
            tabIndex={TAB_INDEX_IDL.TABBABLE}
          >
            <table className={MARKDOWN.TABLE}>{children}</table>
          </div>
        );
      },
      thead({ children }) {
        return <thead className={MARKDOWN.TABLE_HEAD}>{children}</thead>;
      },
      th({ children }) {
        return <th className={MARKDOWN.TABLE_TH}>{children}</th>;
      },
      td({ children }) {
        return <td className={MARKDOWN.TABLE_TD}>{children}</td>;
      },
      tr({ children }) {
        return <tr className={MARKDOWN.TABLE_TR}>{children}</tr>;
      },
      h1({ children }) {
        const text = childrenToText(children);
        const slug = generateSlug(text);
        return (
          <h1 id={slug} className={MARKDOWN.H1}>
            <HeadingAnchor headingText={text}>{children}</HeadingAnchor>
          </h1>
        );
      },
      h2({ children }) {
        const text = childrenToText(children);
        const slug = generateSlug(text);
        return (
          <h2 id={slug} className={MARKDOWN.H2}>
            <HeadingAnchor headingText={text}>{children}</HeadingAnchor>
          </h2>
        );
      },
      h3({ children }) {
        const text = childrenToText(children);
        const slug = generateSlug(text);
        return (
          <h3 id={slug} className={MARKDOWN.H3}>
            <HeadingAnchor headingText={text}>{children}</HeadingAnchor>
          </h3>
        );
      },
      h4({ children }) {
        const text = childrenToText(children);
        const slug = generateSlug(text);
        return (
          <h4 id={slug} className={MARKDOWN.H4}>
            <HeadingAnchor headingText={text}>{children}</HeadingAnchor>
          </h4>
        );
      },
      h5({ children }) {
        const text = childrenToText(children);
        const slug = generateSlug(text);
        return (
          <h5 id={slug} className={MARKDOWN.H5}>
            <HeadingAnchor headingText={text}>{children}</HeadingAnchor>
          </h5>
        );
      },
      h6({ children }) {
        const text = childrenToText(children);
        const slug = generateSlug(text);
        return (
          <h6 id={slug} className={MARKDOWN.H6}>
            <HeadingAnchor headingText={text}>{children}</HeadingAnchor>
          </h6>
        );
      },
      p({ children }) {
        return <p className={MARKDOWN.PARAGRAPH}>{children}</p>;
      },
      ul({ children }) {
        return <ul className={MARKDOWN.UL}>{children}</ul>;
      },
      ol({ children }) {
        return <ol className={MARKDOWN.OL}>{children}</ol>;
      },
      li({ children }) {
        return <li className={MARKDOWN.LI}>{children}</li>;
      },
      a({ children, href }) {
        // Internal #hash anchors link to in-document headings (slugged by
        // HeadingAnchor); opening them in a new tab would duplicate the page.
        if (typeof href === "string" && href.startsWith("#")) {
          return (
            <a
              href={href}
              className={MARKDOWN.LINK}
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById(href.slice(1));
                if (!target) return;
                target.scrollIntoView({
                  behavior: getScrollBehavior(),
                  block: "start",
                });
                // tabIndex -1 keeps it out of tab order while allowing focus.
                target.tabIndex = TAB_INDEX_IDL.NOT_FOCUSABLE;
                target.focus({ preventScroll: true });
              }}
            >
              {children}
            </a>
          );
        }

        return (
          <a
            href={href}
            className={`${MARKDOWN.LINK} group inline-flex items-center gap-0.5`}
            target={HTML_LINK_TARGETS.BLANK}
            rel={HTML_LINK_RELS.NOOPENER_NOREFERRER}
          >
            {children}
            <span className={FOCUS_ANNOUNCER.LIVE_REGION_CLASS}>
              {ACCESSIBILITY_LABELS.MARKDOWN.OPENS_IN_NEW_TAB}
            </span>
            {/* External link indicator — visible on hover/focus to signal the
                link opens in a new tab, matching the Header pattern. */}
            <Icon
              name="externalLink"
              className="w-3 h-3 opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60 transition-all duration-200 flex-shrink-0"
            />
          </a>
        );
      },
      img({ src, alt, title }) {
        return (
          <img
            src={src || undefined}
            alt={getImageAccessibleName(src ?? "", alt ?? "", title ?? "")}
            title={title}
            className={MARKDOWN.IMAGE}
            loading={HTML_LOADING_VALUES.LAZY}
            decoding={HTML_DECODING_VALUES.ASYNC}
          />
        );
      },
      hr() {
        return <hr className={MARKDOWN.HR} />;
      },
    }),
    []
  );

  return (
    <div className={clsx(MARKDOWN.CONTENT_WRAPPER, className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {sanitizedContent}
      </ReactMarkdown>
    </div>
  );
}

/**
 * Memoized MarkdownRenderer component for optimal re-render performance.
 * Exported as the default MarkdownRenderer component.
 */
export const MarkdownRenderer = memo(MarkdownRendererComponent);
