import ReactQuill from "react-quill";
import "react-quill/dist/quill.core.css";
import "./RichText.scss";

const MODULES = { toolbar: false };

// Shows saved text through Quill, which keeps only the formats it knows.
export default function RichTextView({ value }) {
    return <ReactQuill className="rich-text-view" theme={null} modules={MODULES} readOnly value={value} />;
}
