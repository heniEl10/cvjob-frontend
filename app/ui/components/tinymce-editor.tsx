import { useRef, useEffect, useId } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { Editor as TinyMCEReactEditor } from "tinymce";

interface TinyMCEReactEditorProps {
  initialValue: string;
  onChange: (content: string) => void;
}

export default function TinyMCEEditor({
  initialValue,
  onChange,
}: TinyMCEReactEditorProps) {
  const editorRef = useRef<TinyMCEReactEditor | null>(null);
  const editorId = useId();

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.setContent(initialValue);
    }
  }, [initialValue]);

  return (
    <Editor
      id={editorId}
      onInit={(evt, editor) => (editorRef.current = editor)}
      initialValue={initialValue}
      init={{
        height: 500,
        menubar: false,
        plugins: [
          "advlist",
          "autolink",
          "lists",
          "link",
          "image",
          "charmap",
          "preview",
          "anchor",
          "searchreplace",
          "visualblocks",
          "code",
          "fullscreen",
          "insertdatetime",
          "media",
          "table",
          "code",
          "help",
          "wordcount",
        ],
        toolbar:
          "undo redo | " +
          "fontsize | " +
          "bold italic | " +
          "forecolor backcolor | " +
          "alignleft aligncenter alignright alignjustify | " +
          "bullist numlist | " +
          "link | " +
          "removeformat | help",
        content_style: `
          body { font-family:Helvetica,Arial,sans-serif; font-size:14px }
        `,
        font_size_formats: "8px 10px 12px 14px 16px 18px 20px 24px 36px 48px",
        color_map: [
          "000000",
          "Black",
          "808080",
          "Gray",
          "FFFFFF",
          "White",
          "FF0000",
          "Red",
          "00FF00",
          "Green",
          "0000FF",
          "Blue",
          "FFFF00",
          "Yellow",
          "FF00FF",
          "Magenta",
          "00FFFF",
          "Cyan",
        ],
        textcolor_cols: 5,
        textcolor_rows: 2,
        inline_styles: true,
        formats: {
          bold: { inline: "span", styles: { fontWeight: "bold" } },
          italic: { inline: "span", styles: { fontStyle: "italic" } },
          underline: {
            inline: "span",
            styles: { textDecoration: "underline" },
          },
          strikethrough: {
            inline: "span",
            styles: { textDecoration: "line-through" },
          },
          forecolor: { inline: "span", styles: { color: "%value" } },
          hilitecolor: {
            inline: "span",
            styles: { backgroundColor: "%value" },
          },
          fontsize: { inline: "span", styles: { fontSize: "%value" } },
        },
        setup: (editor) => {
          editor.on("init", () => {
            // Alignment
            editor.formatter.register("alignleft", {
              selector: "p,h1,h2,h3,h4,h5,h6,td,th,div,ul,ol,li",
              styles: { textAlign: "left" },
            });
            editor.formatter.register("aligncenter", {
              selector: "p,h1,h2,h3,h4,h5,h6,td,th,div,ul,ol,li",
              styles: { textAlign: "center" },
            });
            editor.formatter.register("alignright", {
              selector: "p,h1,h2,h3,h4,h5,h6,td,th,div,ul,ol,li",
              styles: { textAlign: "right" },
            });
            editor.formatter.register("alignjustify", {
              selector: "p,h1,h2,h3,h4,h5,h6,td,th,div,ul,ol,li",
              styles: { textAlign: "justify" },
            });

            // Lists
            editor.formatter.register("bullist", {
              selector: "ul",
              styles: { listStyleType: "disc" },
            });
            editor.formatter.register("numlist", {
              selector: "ol",
              styles: { listStyleType: "decimal" },
            });
          });

          // Override default list behavior
          editor.on("BeforeExecCommand", (e) => {
            if (
              e.command === "InsertUnorderedList" ||
              e.command === "InsertOrderedList"
            ) {
              e.preventDefault();
              const listType =
                e.command === "InsertUnorderedList" ? "bullist" : "numlist";
              editor.execCommand(
                "InsertHTML",
                false,
                `<${listType === "bullist" ? "ul" : "ol"} style="list-style-type: ${listType === "bullist" ? "disc" : "decimal"}; padding-left: 40px;"><li></li></${listType === "bullist" ? "ul" : "ol"}>`,
              );
            }
          });

          // Handle anchor tags
          editor.on("click", (e) => {
            const node = e.target;
            if (node.nodeName.toLowerCase() === "a") {
              const href = node.getAttribute("href");
              if (href) {
                editor.windowManager.open({
                  title: "Edit Link",
                  body: {
                    type: "panel",
                    items: [
                      {
                        type: "input",
                        name: "href",
                        label: "URL",
                      },
                    ],
                  },
                  initialData: { href: href },
                  buttons: [
                    {
                      type: "submit",
                      text: "OK",
                    },
                  ],
                  onSubmit: (api) => {
                    const data = api.getData();
                    node.setAttribute("href", data.href);
                    api.close();
                  },
                });
              }
            }
          });
        },
      }}
      onEditorChange={(content) => onChange(content)}
      tinymceScriptSrc="/tinymce/tinymce.min.js"
    />
  );
}
