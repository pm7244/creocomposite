import React from "react";
import SunEditor from "suneditor-react";
import { stripHtmlTags } from "../common/textUtils";

const PlainTextEditor = ({ 
  value, 
  onChange, 
  placeholder = "Enter text...",
  height = 150,
  ...props 
}) => {
  
  const handleChange = (content) => {
    // Strip HTML tags and pass plain text to parent
    const plainText = stripHtmlTags(content);
    onChange(plainText);
  };

  const editorOptions = {
    height: height,
    placeholder: placeholder,
    buttonList: [
      ['undo', 'redo'],
      ['font', 'fontSize'],
      ['bold', 'underline', 'italic', 'strike'],
      ['fontColor', 'hiliteColor'],
      ['removeFormat'],
      ['outdent', 'indent'],
      ['align', 'list'],
      ['link']
    ],
    formats: ['p'], // Only allow paragraph formatting
    defaultTag: 'p',
    ...props.setOptions
  };

  return (
    <SunEditor
      setContents={value || ''}
      onChange={handleChange}
      setOptions={editorOptions}
      {...props}
    />
  );
};

export default PlainTextEditor;
