import React, { useRef, useState } from 'react';
import { Box, Button, Stack, Typography, Slider, Card, CardContent } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import DescriptionIcon from '@mui/icons-material/Description';
import ImageIcon from '@mui/icons-material/Image';
import pptxgen from 'pptxgenjs';
import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, ImageRun } from 'docx';
import { saveAs } from 'file-saver';

function ImageConverter() {
  const [image, setImage] = useState(null);
  const [imgDataUrl, setImgDataUrl] = useState('');
  const [scale, setScale] = useState(100);
  const fileInputRef = useRef();

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      setImgDataUrl(evt.target.result);
      setImage(file);
    };
    reader.readAsDataURL(file);
  };

  // Resize image using canvas
  const getResizedDataUrl = async (format = 'image/png') => {
    return new Promise((resolve) => {
      const img = new window.Image();
      img.onload = () => {
        const width = img.width * (scale / 100);
        const height = img.height * (scale / 100);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL(format));
      };
      img.src = imgDataUrl;
    });
  };

  // Export as PNG/JPEG
  const handleExportImage = async (type) => {
    const dataUrl = await getResizedDataUrl(type === 'png' ? 'image/png' : 'image/jpeg');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `image.${type}`;
    link.click();
  };

  // Export as PDF
  const handleExportPDF = async () => {
    const dataUrl = await getResizedDataUrl('image/png');
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(dataUrl);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('image.pdf');
  };

  // Export as PPT
  const handleExportPPT = async () => {
    const dataUrl = await getResizedDataUrl('image/png');
    const pptx = new pptxgen();
    const slide = pptx.addSlide();
    slide.addImage({ data: dataUrl, x: 0.5, y: 0.5, w: 6, h: 4 });
    pptx.writeFile('image.pptx');
  };

  // Export as DOCX
  const handleExportDOCX = async () => {
    const dataUrl = await getResizedDataUrl('image/png');
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const arrayBuffer = await blob.arrayBuffer();
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [
                new ImageRun({
                  data: arrayBuffer,
                  transformation: { width: 400 * (scale / 100), height: 300 * (scale / 100) },
                }),
              ],
            }),
          ],
        },
      ],
    });
    Packer.toBlob(doc).then(blob => {
      saveAs(blob, 'image.docx');
    });
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>Image Converter</Typography>
        <Stack direction="row" spacing={2} alignItems="center" mb={2}>
          <Button variant="contained" component="label" startIcon={<ImageIcon />}>
            Upload Image
            <input type="file" accept="image/*" hidden ref={fileInputRef} onChange={handleImageUpload} />
          </Button>
          {imgDataUrl && (
            <Typography variant="body2">{image?.name}</Typography>
          )}
        </Stack>
        {imgDataUrl && (
          <Box mb={2} textAlign="center">
            <img
              src={imgDataUrl}
              alt="preview"
              style={{
                maxWidth: '100%',
                maxHeight: 300,
                width: `${scale}%`,
                height: 'auto',
                borderRadius: 8,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}
            />
            <Box mt={2}>
              <Typography gutterBottom>Upscale / Downscale</Typography>
              <Slider
                value={scale}
                min={10}
                max={200}
                step={1}
                onChange={(_, v) => setScale(v)}
                valueLabelDisplay="auto"
                sx={{ maxWidth: 300, mx: 'auto' }}
              />
            </Box>
          </Box>
        )}
        <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
          <Button variant="contained" color="error" startIcon={<PictureAsPdfIcon />} onClick={handleExportPDF} disabled={!imgDataUrl}>PDF</Button>
          <Button variant="contained" color="warning" startIcon={<SlideshowIcon />} onClick={handleExportPPT} disabled={!imgDataUrl}>PPT</Button>
          <Button variant="contained" color="primary" startIcon={<DescriptionIcon />} onClick={handleExportDOCX} disabled={!imgDataUrl}>DOCX</Button>
          <Button variant="contained" color="success" onClick={() => handleExportImage('png')} disabled={!imgDataUrl}>PNG</Button>
          <Button variant="contained" color="info" onClick={() => handleExportImage('jpeg')} disabled={!imgDataUrl}>JPEG</Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default ImageConverter;
