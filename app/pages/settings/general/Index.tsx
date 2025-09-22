import { useState } from 'react';
import { Box, Paper, Typography, Select, MenuItem, FormControl, Button, IconButton } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import Avatar from 'components/Avatar';
import { useUpdateSettingsMutation } from 'api/authApi';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import toast from 'react-hot-toast';
import './General.scss';

const GeneralSettings = () => {
  const navigate = useNavigate();
  const [updateSettings] = useUpdateSettingsMutation();
  const userInfo = useSelector((state: RootState) => state.auth.user) as {
    email: string;
    name: string;
    settings: {
      label_layout?: string;
      label_format?: string;
      packing_gift?: string;
      spreadsheet_export_format?: string;
      automatic_address_correction?: string;
    };
  };

  const [formData, setFormData] = useState({
    labelSize: userInfo.settings.label_layout || '4X6',
    labelFiletype: userInfo.settings.label_format || 'pdf',
    packingLists: userInfo.settings.packing_gift || 'disable',
    spreadsheetExport: userInfo.settings.spreadsheet_export_format || 'xlsx',
    addressCorrection: userInfo.settings.automatic_address_correction || 'enable',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveChanges = async () => {
    try {
      await updateSettings({
        label_size: formData.labelSize,
        label_filetype: formData.labelFiletype,
        packing_lists: formData.packingLists,
        spreadsheet_export: formData.spreadsheetExport,
        address_correction: formData.addressCorrection,
      })
        .unwrap()
        .then((res) => {
          if (res.success) {
            toast.success(res.message);
          }
        });
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  return (
    <Box className="general-settings-page">
      {/* Header */}
      <Box className="general-header">
        <Box className="header-left">
          <IconButton onClick={() => navigate('/settings')} className="back-button">
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" className="page-title">
            General Settings
          </Typography>
        </Box>
        <Avatar isOnline={false} username={'A'} />
      </Box>

      <Box className="settings-content">
        <Paper className="settings-section">
          {/* Label Size */}
          <Box className="setting-group">
            <Typography variant="h6" className="setting-title">
              Label Size
            </Typography>
            <Typography variant="body2" className="setting-description">
              Choose standard 4×6" labels or 2×7" labels for small label printers.{' '}
              <span className="warning">Warning:</span> The 2×7" label size is only available for USPS shipments and it
              does not support rubber stamps, customs forms for international or military shipments, packing lists or
              gift messages, or ZPL format, so those features will be disabled when 2×7" is selected.{' '}
              <a href="#" className="learn-more">
                Learn more about 2×7" labels!
              </a>
            </Typography>
            <FormControl fullWidth className="setting-select">
              <Select
                value={formData.labelSize}
                onChange={(e) => handleInputChange('labelSize', e.target.value)}
                className="custom-select"
              >
                <MenuItem value="2X7">2×7" labels</MenuItem>
                <MenuItem value="4X6">4×6" labels</MenuItem>
                <MenuItem value="8.5X11">8.5×11" labels</MenuItem>
              </Select>
              <Typography variant="caption" className="select-description">
                For regular desktop printers and label printers like the Brother QL-1000 models, Dymo 4XL, or Zebra that
                print 4×6" labels
              </Typography>
            </FormControl>
          </Box>

          {/* Label Filetype */}
          <Box className="setting-group">
            <Typography variant="h6" className="setting-title">
              Label Filetype
            </Typography>
            <Typography variant="body2" className="setting-description">
              This is the file format your labels will be generated in. Don't choose ZPL unless you know how to open
              those files!
            </Typography>
            <FormControl fullWidth className="setting-select">
              <Select
                value={formData.labelFiletype}
                onChange={(e) => handleInputChange('labelFiletype', e.target.value)}
                className="custom-select"
              >
                <MenuItem value="pdf">PDF (Recommended)</MenuItem>
                <MenuItem value="zpl">ZPL</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Packing Lists and Gift Messages */}
          <Box className="setting-group">
            <Typography variant="h6" className="setting-title">
              Packing Lists and Gift Messages
            </Typography>
            <Typography variant="body2" className="setting-description">
              Print packing lists and/or gift messages for every label created from an integration. Not available when
              creating single labels from the form or uploading spreadsheets. Packing lists will be generated when
              buying labels or when you reload any previously purchased labels. Gift Messages will only be created if
              the order has one.{' '}
              <a href="#" className="learn-more">
                Learn more!
              </a>
            </Typography>
            <FormControl fullWidth className="setting-select">
              <Select
                value={formData.packingLists}
                onChange={(e) => handleInputChange('packingLists', e.target.value)}
                className="custom-select"
              >
                <MenuItem value="disable">Disabled</MenuItem>
                <MenuItem value="packing">Packing Lists Only</MenuItem>
                <MenuItem value="gift">Gift Messages Only</MenuItem>
                <MenuItem value="both">Both</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Spreadsheet Export Filetype */}
          <Box className="setting-group">
            <Typography variant="h6" className="setting-title">
              Spreadsheet Export Filetype
            </Typography>
            <Typography variant="body2" className="setting-description">
              This is the format any reports or exports that you download will be in. XLSX allows for richer formatting,
              and prevents applications like Excel from automatically turning tracking numbers into scientific notation.
            </Typography>
            <FormControl fullWidth className="setting-select">
              <Select
                value={formData.spreadsheetExport}
                onChange={(e) => handleInputChange('spreadsheetExport', e.target.value)}
                className="custom-select"
              >
                <MenuItem value="xlsx">XLSX (Recommended)</MenuItem>
                <MenuItem value="csv">CSV</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Enable Automatic Address Correction */}
          <Box className="setting-group">
            <Typography variant="h6" className="setting-title">
              Enable Automatic Address Correction
            </Typography>
            <Typography variant="body2" className="setting-description">
              This feature automatically sends every address to USPS and corrects it if USPS offers any suggestions. In
              rare occasions, USPS may have faulty data which results in an undeliverable package. This is particularly
              the case for Puerto Rico. Otherwise, 99% of the time this feature will help you lessen invalid addresses!{' '}
              <a href="#" className="learn-more">
                Learn more here.
              </a>
            </Typography>
            <FormControl fullWidth className="setting-select">
              <Select
                value={formData.addressCorrection}
                onChange={(e) => handleInputChange('addressCorrection', e.target.value)}
                className="custom-select"
              >
                <MenuItem value="enable">Enabled</MenuItem>
                <MenuItem value="disable">Disabled</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Save Button */}
          <Box className="save-button-container">
            <Button variant="contained" onClick={handleSaveChanges} className="save-button">
              Save Changes
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default GeneralSettings;
