// MainEditor.js - Main text editor with all actions and features
import React, { useRef, useState } from 'react';
import ReactQuill from 'react-quill'; // Rich text editor
import 'react-quill/dist/quill.snow.css';
import './MainEditor.css';
import FileTypeButtons from './FileTypeButtons'; // Export buttons
import html2canvas from 'html2canvas'; // For export as image
import ExportSettingsModal from './ExportSettingsModal'; // Export settings modal
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import SaveIcon from '@mui/icons-material/Save';
import DownloadIcon from '@mui/icons-material/Download';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import ImageIcon from '@mui/icons-material/Image';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import GroupIcon from '@mui/icons-material/Group';
import SettingsIcon from '@mui/icons-material/Settings';

function MainEditor({ text, setText }) {
  // Refs for file/image input and editor
  const fileInputRef = useRef();
  const imageInputRef = useRef();
  const editorDivRef = useRef();
  const quillRef = useRef();

  // Undo/redo stacks and state
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [internalChange, setInternalChange] = useState(false);
  // Export settings modal state
  const [showExportSettings, setShowExportSettings] = useState(false);
  // Export options (font size, family)
  const [exportOptions, setExportOptions] = useState({ fontSize: '16', fontFamily: 'Arial' });
  // Drag-and-drop state
  const [dragActive, setDragActive] = useState(false);

  // Undo handler
  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setRedoStack([text, ...redoStack]);
    setUndoStack(undoStack.slice(0, -1));
    setInternalChange(true);
    setText(prev);
  };
  // Redo handler
  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[0];
    setUndoStack([...undoStack, text]);
    setRedoStack(redoStack.slice(1));
    setInternalChange(true);
    setText(next);
  };

  // Track changes for undo/redo
  const handleEditorChange = (value) => {
    if (!internalChange) {
      setUndoStack([...undoStack, text]);
      setRedoStack([]);
      setText(value);
    } else {
      setInternalChange(false);
      setText(value);
    }
  };

  // Remove all images from the editor content
  const handleRemoveImages = () => {
    const noImages = text.replace(/<img[^>]*>/g, '');
    setText(noImages);
  };

  // Save to localStorage
  const handleSave = () => {
    localStorage.setItem('dashboard_doc', text);
    alert('Document saved!');
  };

  // Load from localStorage
  const handleLoad = () => {
    const saved = localStorage.getItem('dashboard_doc');
    if (saved !== null) setText(saved);
    else alert('No saved document found.');
  };

  // Export as JSON
  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ text })], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dashboard_doc.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import from JSON
  const handleImport = e => {
    const file = e.target.files ? e.target.files[0] : e.dataTransfer.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      try {
        const data = JSON.parse(evt.target.result);
        if (data.text !== undefined) setText(data.text);
        else alert('Invalid file format.');
      } catch {
        alert('Invalid file format.');
      }
    };
    reader.readAsText(file);
  };

  // Import image and insert into editor at cursor
  const handleImageImport = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      const quill = quillRef.current;
      if (quill && quill.getEditor) {
        const editor = quill.getEditor();
        const range = editor.getSelection(true);
        editor.insertEmbed(range ? range.index : 0, 'image', evt.target.result, 'user');
      }
    };
    reader.readAsDataURL(file);
  };

  // Drag-and-drop handlers for JSON import
  const handleDragOver = e => {
    e.preventDefault();
    setDragActive(true);
  };
  const handleDragLeave = e => {
    e.preventDefault();
    setDragActive(false);
  };
  const handleDrop = e => {
    e.preventDefault();
    setDragActive(false);
    handleImport(e);
  };

  // Export the editor as PNG/JPG using html2canvas
  const handleExportImage = async (type) => {
    if (!editorDivRef.current) return;
    const node = editorDivRef.current.querySelector('.ql-editor');
    if (!node) return;
    const canvas = await html2canvas(node, { backgroundColor: '#fff' });
    const link = document.createElement('a');
    link.href = canvas.toDataURL(`image/${type}`);
    link.download = `dashboard_doc.${type}`;
    link.click();
  };

  // Placeholder for cloud save
  const handleCloudSave = (service) => {
    alert(`Save to ${service} is a placeholder. Real integration requires OAuth and API setup.`);
  };

  // Placeholder for collaboration
  const handleCollaborate = () => {
    alert('Real-time collaboration is a placeholder. This would require backend integration (e.g., Firebase, Socket.io).');
  };

  // Open/close export settings modal
  const handleOpenExportSettings = () => setShowExportSettings(true);
  const handleCloseExportSettings = () => setShowExportSettings(false);

  // Render the editor UI
  return (
    <div 
      className={`main-editor${dragActive ? ' drag-active' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Export settings modal */}
      <ExportSettingsModal
        isOpen={showExportSettings}
        onClose={handleCloseExportSettings}
        options={exportOptions}
        setOptions={setExportOptions}
      />
      {/* Editor action buttons */}
      <Stack direction="row" spacing={1} className="editor-actions" flexWrap="wrap">
        {/* Only Undo/Redo are conditionally disabled */}
        <Button onClick={handleUndo} disabled={undoStack.length === 0} startIcon={<UndoIcon />}>Undo</Button>
        <Button onClick={handleRedo} disabled={redoStack.length === 0} startIcon={<RedoIcon />}>Redo</Button>
        <Button onClick={handleSave} startIcon={<SaveIcon />}>Save</Button>
        <Button onClick={handleLoad} startIcon={<DownloadIcon />}>Load</Button>
        <Button onClick={handleExport} startIcon={<DownloadIcon />}>Export</Button>
        <Button onClick={() => fileInputRef.current.click()} startIcon={<UploadFileIcon />}>Import</Button>
        <Button onClick={() => imageInputRef.current.click()} startIcon={<ImageIcon />}>Import Image</Button>
        <Button onClick={handleRemoveImages} startIcon={<DeleteIcon />}>Remove Images</Button>
        <Button onClick={() => handleExportImage('png')} startIcon={<ImageIcon />}>Export as PNG</Button>
        <Button onClick={() => handleExportImage('jpeg')} startIcon={<ImageIcon />}>Export as JPG</Button>
        <Button onClick={() => handleCloudSave('Google Drive')} startIcon={<CloudUploadIcon />}>Google Drive</Button>
        <Button onClick={() => handleCloudSave('Dropbox')} startIcon={<CloudUploadIcon />}>Dropbox</Button>
        <Button onClick={() => handleCloudSave('OneDrive')} startIcon={<CloudUploadIcon />}>OneDrive</Button>
        <Button onClick={handleCollaborate} startIcon={<GroupIcon />}>Collaborate</Button>
        <Button onClick={handleOpenExportSettings} startIcon={<SettingsIcon />}>Export Settings</Button>
        {/* Hidden file inputs for import actions */}
        <input
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handleImport}
        />
        <input
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          ref={imageInputRef}
          onChange={handleImageImport}
        />
      </Stack>
      {/* Rich text editor */}
      <div ref={editorDivRef}>
        <ReactQuill
          className="editor-textarea"
          theme="snow"
          value={text}
          onChange={handleEditorChange}
          placeholder="Typed here..."
          spellCheck={true}
          ref={quillRef}
        />
      </div>
      {/* Drag overlay for file import */}
      {dragActive && (
        <div className="drag-overlay">Drop a JSON file to import your document</div>
      )}
      {/* Spellcheck note */}
      <div className="spellcheck-note">
        <span>Spellcheck is enabled. For grammar suggestions, use a browser extension like Grammarly.</span>
      </div>
      {/* Export buttons for PDF, PPT, DOCX */}
      <FileTypeButtons text={text} exportOptions={exportOptions} />
    </div>
  );
}

export default MainEditor;
