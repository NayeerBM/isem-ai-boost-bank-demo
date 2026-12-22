import ReactQuill, { Quill } from "react-quill";
import "react-quill/dist/quill.snow.css";
import { QUILL_ICONS } from "../../assets/SVGIcon/quillIcons";
import "./RichText.scss";

const icons = Quill.import("ui/icons");
Object.assign(icons, { ...QUILL_ICONS, list: { ...icons.list, ...QUILL_ICONS.list } });

const TOOLS = ["bold", "italic", "underline", "link", { list: "ordered" }, { list: "bullet" }];
const MODULES = {
    full: { toolbar: [["bold", "italic", "underline", "link"], [{ list: "ordered" }, { list: "bullet" }], ["clean"]] },
    comment: { toolbar: TOOLS },
};

// The same editor as devtest. `variant` "comment" puts the tools under the text.
export default function RichText({ variant = "full", value, onChange }) {
    return (
        <ReactQuill
            className={`rich-text rich-text-${variant}`}
            theme="snow"
            modules={MODULES[variant]}
            bounds=".rich-text"
            placeholder="Write something"
            value={value}
            onChange={onChange}
        />
    );
}
