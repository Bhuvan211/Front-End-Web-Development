import React from 'react';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Stack from '@mui/material/Stack';
import './ExportSettingsModal.css';

function ExportSettingsModal({ isOpen, onClose, options, setOptions }) {
  return (
    <Modal open={isOpen} onClose={onClose}>
      <Box className="export-settings-modal" sx={{ bgcolor: 'background.paper', p: 4, borderRadius: 2, minWidth: 300 }}>
        <Typography variant="h6" mb={2}>Export Settings</Typography>
        <Stack spacing={2}>
          <FormControl fullWidth>
            <InputLabel id="font-size-label">Font Size</InputLabel>
            <Select
              labelId="font-size-label"
              value={options.fontSize}
              label="Font Size"
              onChange={e => setOptions({ ...options, fontSize: e.target.value })}
            >
              {[12, 14, 16, 18, 20, 24].map(size => (
                <MenuItem key={size} value={size}>{size}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel id="font-family-label">Font Family</InputLabel>
            <Select
              labelId="font-family-label"
              value={options.fontFamily}
              label="Font Family"
              onChange={e => setOptions({ ...options, fontFamily: e.target.value })}
            >
              {['Arial', 'Times New Roman', 'Calibri', 'Courier New', 'Georgia'].map(f => (
                <MenuItem key={f} value={f}>{f}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button onClick={onClose} variant="contained" sx={{ alignSelf: 'flex-end' }}>Close</Button>
        </Stack>
      </Box>
    </Modal>
  );
}

export default ExportSettingsModal;
