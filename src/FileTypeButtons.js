import React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import DescriptionIcon from '@mui/icons-material/Description';
import './FileTypeButtons.css';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import pptxgen from 'pptxgenjs';

function downloadFile(filename, content) {
  const element = document.createElement('a');
  const file = new Blob([content], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

function FileTypeButtons({ text, exportOptions }) {
  const fontSize = parseInt(exportOptions?.fontSize || 16, 10);
  const fontFamily = exportOptions?.fontFamily || 'Arial';

  const handlePDF = () => {
    const doc = new jsPDF();
    doc.setFont(fontFamily);
    doc.setFontSize(fontSize);
    doc.text(text.replace(/<[^>]+>/g, ''), 10, 10); // Remove HTML tags for PDF
    doc.save('document.pdf');
  };

  const handleDOCX = () => {
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: text.replace(/<[^>]+>/g, ''),
                  font: fontFamily,
                  size: fontSize * 2, // docx uses half-points
                }),
              ],
            }),
          ],
        },
      ],
    });
    Packer.toBlob(doc).then(blob => {
      saveAs(blob, 'document.docx');
    });
  };

  const handlePPT = () => {
    const pptx = new pptxgen();
    const slide = pptx.addSlide();
    slide.addText(text.replace(/<[^>]+>/g, ''), {
      x: 0.5, y: 0.5, fontSize: fontSize, fontFace: fontFamily,
    });
    pptx.writeFile('document.pptx');
  };

  // New handler for TXT download
  const handleTXT = () => {
    downloadFile('document.txt', text.replace(/<[^>]+>/g, ''));
  };

  return (
    <Stack direction="row" spacing={2} justifyContent="center" className="filetype-buttons">
      <Button variant="contained" color="error" startIcon={<PictureAsPdfIcon />} onClick={handlePDF}>
        PDF
      </Button>
      <Button variant="contained" color="warning" startIcon={<SlideshowIcon />} onClick={handlePPT}>
        PPT
      </Button>
      <Button variant="contained" color="primary" startIcon={<DescriptionIcon />} onClick={handleDOCX}>
        DOCX
      </Button>
      <Button variant="contained" color="success" onClick={handleTXT}>
        TXT
      </Button>
    </Stack>
  );
}

export default FileTypeButtons;
