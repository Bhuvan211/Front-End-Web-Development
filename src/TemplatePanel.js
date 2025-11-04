import React from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import './TemplatePanel.css';

const templates = [
  { name: 'Blank', content: '' },
  { name: 'Meeting Notes', content: '<h2>Meeting Notes</h2><ul><li>Attendees:</li><li>Agenda:</li><li>Notes:</li></ul>' },
  { name: 'Project Plan', content: '<h2>Project Plan</h2><ol><li>Objective</li><li>Milestones</li><li>Timeline</li></ol>' },
  { name: 'Report', content: '<h2>Report Title</h2><p>Introduction...</p><h3>Findings</h3><ul><li>Finding 1</li><li>Finding 2</li></ul>' },
];

function TemplatePanel({ onTemplate }) {
  const handleChange = (e) => {
    const selected = templates.find(t => t.name === e.target.value);
    if (selected) onTemplate(selected.content);
  };

  return (
    <div className="template-panel">
      <FormControl fullWidth size="small">
        <InputLabel id="template-select-label">Select Template</InputLabel>
        <Select
          labelId="template-select-label"
          defaultValue=""
          label="Select Template"
          onChange={handleChange}
        >
          <MenuItem value="" disabled>Select Template</MenuItem>
          {templates.map(t => (
            <MenuItem key={t.name} value={t.name}>{t.name}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}

export default TemplatePanel;
