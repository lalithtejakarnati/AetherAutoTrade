"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Highlight from "@tiptap/extension-highlight";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Color from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import { useCallback, useRef, useEffect, useState, type ForwardRefExoticComponent, type RefAttributes, forwardRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Table as TableIcon,
  CheckSquare,
  Highlighter,
  Underline as UnderlineIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Minus,
  Type,
  Undo,
  Redo,
} from "lucide-react";

const lowlight = createLowlight(common);

interface ToolbarButtonProps {
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}

function ToolbarButton({
  onClick,
  isActive = false,
  disabled = false,
  title,
  children,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={`editor-toolbar__button ${isActive ? "editor-toolbar__button--active" : ""} ${disabled ? "editor-toolbar__button--disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={isActive}
    >
      {children}
    </button>
  );
}

interface ToolbarGroupProps {
  children: React.ReactNode;
}

function ToolbarGroup({ children }: ToolbarGroupProps) {
  return <div className="editor-toolbar__group" role="group">{children}</div>;
}

interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  editable?: boolean;
  minHeight?: string;
  maxHeight?: string;
  showToolbar?: boolean;
  autoFocus?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const RichTextEditor = forwardRef<HTMLDivElement, RichTextEditorProps>(
  (
    {
      className = "",
      value = "",
      onChange,
      placeholder = "Start writing...",
      editable = true,
      minHeight = "300px",
      maxHeight = "600px",
      showToolbar = true,
      autoFocus = false,
      style,
    },
    ref
  ) => {
    const [isLinkOpen, setIsLinkOpen] = useState(false);
    const [linkUrl, setLinkUrl] = useState("");
    const editorRef = useRef<Editor | null>(null);

    const editor = useEditor({
      extensions: [
        StarterKit.configure({
          codeBlock: false,
          heading: {
            levels: [1, 2, 3],
          },
        }),
        Placeholder.configure({
          placeholder,
        }),
        Link.configure({
          openOnClick: false,
          HTMLAttributes: {
            rel: "noopener noreferrer",
            class: "editor-link",
          },
        }),
        Image.configure({
          HTMLAttributes: {
            class: "editor-image",
          },
        }),
        Table.configure({
          resizable: true,
        }),
        TableRow,
        TableCell.configure({
          HTMLAttributes: {
            class: "editor-table-cell",
          },
        }),
        TableHeader,
        TaskList,
        TaskItem.configure({
          nested: true,
        }),
        Highlight.configure({
          multicolor: true,
        }),
        Underline,
        TextAlign.configure({
          types: ["heading", "paragraph"],
        }),
        Color,
        TextStyle,
        CodeBlockLowlight.configure({
          lowlight,
        }),
      ],
      content: value,
      editable,
      autofocus: autoFocus,
      onUpdate: ({ editor }) => {
        onChange?.(editor.getHTML());
      },
      editorProps: {
        attributes: {
          class: "editor-content",
          style: `min-height: ${minHeight}; max-height: ${maxHeight};`,
        },
      },
    });

    useEffect(() => {
      editorRef.current = editor;
    }, [editor]);

    const handleLinkClick = useCallback(() => {
      if (editor?.can().chain().focus().setLink({ href: linkUrl }).run()) {
        setIsLinkOpen(false);
        setLinkUrl("");
      }
    }, [editor, linkUrl]);

    const handleAddLink = useCallback(() => {
      const { state } = editor!;
      const { from, to, empty } = state.selection;

      if (empty) {
        setIsLinkOpen(true);
      } else {
        const url = prompt("Enter URL:");
        if (url) {
          editor?.chain().focus().setLink({ href: url }).run();
        }
      }
    }, [editor]);

    const handleAddImage = useCallback(() => {
      const url = prompt("Enter image URL:");
      if (url) {
        editor?.chain().focus().setImage({ src: url }).run();
      }
    }, [editor]);

    const handleAddTable = useCallback(() => {
      editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
    }, [editor]);

    const handleCodeBlock = useCallback(() => {
      editor?.chain().focus().toggleCodeBlock().run();
    }, [editor]);

    const handleHeading = useCallback(
      (level: 1 | 2 | 3) => {
        editor?.chain().focus().toggleHeading({ level }).run();
      },
      [editor]
    );

    const handleTextAlign = useCallback(
      (alignment: "left" | "center" | "right" | "justify") => {
        editor?.chain().focus().setTextAlign(alignment).run();
      },
      [editor]
    );

    const isTextAlignActive = useCallback(
      (alignment: "left" | "center" | "right" | "justify") => {
        return editor?.isActive({ textAlign: alignment }) ?? false;
      },
      [editor]
    );

    const handleTaskList = useCallback(() => {
      editor?.chain().focus().toggleTaskList().run();
    }, [editor]);

    const handleHighlight = useCallback(() => {
      editor?.chain().focus().toggleHighlight().run();
    }, [editor]);

    const handleUndo = useCallback(() => {
      editor?.chain().focus().undo().run();
    }, [editor]);

    const handleRedo = useCallback(() => {
      editor?.chain().focus().redo().run();
    }, [editor]);

    const isActive = useCallback(
      (name: string) => {
        return editor?.isActive(name) ?? false;
      },
      [editor]
    );

    const canUndo = editor?.can().undo() ?? false;
    const canRedo = editor?.can().redo() ?? false;

    if (!showToolbar) {
      return (
        <div ref={ref} className={`rich-text-editor ${className}`} style={style}>
          <EditorContent editor={editor} />
        </div>
      );
    }

    return (
      <div ref={ref} className={`rich-text-editor ${className}`} style={style}>
        <div className="editor-toolbar" role="toolbar" aria-label="Editor formatting tools">
          <ToolbarGroup>
            <ToolbarButton onClick={handleUndo} disabled={!canUndo} title="Undo (Ctrl+Z)">
              <Undo size={16} />
            </ToolbarButton>
            <ToolbarButton onClick={handleRedo} disabled={!canRedo} title="Redo (Ctrl+Shift+Z)">
              <Redo size={16} />
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ToolbarButton
              onClick={() => handleHeading(1)}
              isActive={isActive("heading") && editor?.getAttributes("heading").level === 1}
              title="Heading 1"
            >
              <Heading1 size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => handleHeading(2)}
              isActive={isActive("heading") && editor?.getAttributes("heading").level === 2}
              title="Heading 2"
            >
              <Heading2 size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => handleHeading(3)}
              isActive={isActive("heading") && editor?.getAttributes("heading").level === 3}
              title="Heading 3"
            >
              <Heading3 size={16} />
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleBold().run()}
              isActive={isActive("bold")}
              title="Bold (Ctrl+B)"
            >
              <Bold size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleItalic().run()}
              isActive={isActive("italic")}
              title="Italic (Ctrl+I)"
            >
              <Italic size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleStrike().run()}
              isActive={isActive("strike")}
              title="Strikethrough"
            >
              <Strikethrough size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleHighlight}
              isActive={isActive("highlight")}
              title="Highlight"
            >
              <Highlighter size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleUnderline().run()}
              isActive={isActive("underline")}
              title="Underline (Ctrl+U)"
            >
              <UnderlineIcon size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleCodeBlock}
              isActive={isActive("codeBlock")}
              title="Code Block"
            >
              <Code size={16} />
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleBulletList().run()}
              isActive={isActive("bulletList")}
              title="Bullet List"
            >
              <List size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleOrderedList().run()}
              isActive={isActive("orderedList")}
              title="Numbered List"
            >
              <ListOrdered size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleTaskList}
              isActive={isActive("taskList")}
              title="Task List"
            >
              <CheckSquare size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor?.chain().focus().toggleBlockquote().run()}
              isActive={isActive("blockquote")}
              title="Quote"
            >
              <Quote size={16} />
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ToolbarButton
              onClick={handleTextAlign.bind(null, "left")}
              isActive={isTextAlignActive("left")}
              title="Align Left"
            >
              <AlignLeft size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleTextAlign.bind(null, "center")}
              isActive={isTextAlignActive("center")}
              title="Align Center"
            >
              <AlignCenter size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleTextAlign.bind(null, "right")}
              isActive={isTextAlignActive("right")}
              title="Align Right"
            >
              <AlignRight size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleTextAlign.bind(null, "justify")}
              isActive={isTextAlignActive("justify")}
              title="Justify"
            >
              <AlignJustify size={16} />
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ToolbarButton
              onClick={handleAddLink}
              isActive={isActive("link")}
              title="Add Link (Ctrl+K)"
            >
              <LinkIcon size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleAddImage}
              isActive={isActive("image")}
              title="Add Image"
            >
              <ImageIcon size={16} />
            </ToolbarButton>
            <ToolbarButton
              onClick={handleAddTable}
              isActive={isActive("table")}
              title="Insert Table"
            >
              <TableIcon size={16} />
            </ToolbarButton>
          </ToolbarGroup>

          {isLinkOpen && (
            <div className="editor-toolbar__link-input">
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLinkClick()}
                placeholder="Enter URL..."
                autoFocus
                className="editor-toolbar__input"
              />
              <button type="button" className="btn btn--primary btn--sm" onClick={handleLinkClick}>
                Apply
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setIsLinkOpen(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>

        <EditorContent editor={editor} className="editor-content-wrapper" />
      </div>
    );
  }
);

RichTextEditor.displayName = "RichTextEditor";

export { RichTextEditor };
export type { RichTextEditorProps };