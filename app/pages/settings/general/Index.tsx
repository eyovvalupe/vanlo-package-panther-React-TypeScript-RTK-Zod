import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import Selector from 'components/Selector';
import { useUpdateSettingsMutation } from 'api/authApi';
import { useGetSettingsQuery } from 'api/authApi';
import type { RootState } from 'store';
import type { UseFormReturn } from 'react-hook-form';
import type { UpdateSettings } from 'types/settings';
import Avatar from 'components/Avatar';
import { Button, Form, FormItem } from 'components';
import ArrowBack from 'assets/icons/ArrowBack.svg';
import toast from 'react-hot-toast';
import type { GeneralFormData } from 'types/settings';
import './General.scss';

const GeneralSettings = () => {
  const navigate = useNavigate();
  const [updateSettings, { isLoading }] = useUpdateSettingsMutation();
  const { refetch: getSettings } = useGetSettingsQuery();
  const formRef = useRef<UseFormReturn | null>(null);
  const hasInitialized = useRef(false);
  const settings = useSelector((state: RootState) => state.auth.settings);

  useEffect(() => {
    getSettings();
  }, [getSettings]);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      formRef.current?.reset({
        labelSize: settings.labelLayout?.value || '4X6',
        labelFiletype: settings.labelFormat?.value || 'pdf',
        packingLists: settings.packingGift?.value || 'disable',
        spreadsheetExport: settings.spreadsheetExportFormat?.value || 'xlsx',
        addressCorrection: settings.automaticAddressCorrection?.value || 'enable',
      });
    }
  }, [settings]);

  const handleSaveChanges = async () => {
    const formData = formRef.current?.getValues() as GeneralFormData;
    const submitData: UpdateSettings = {
      labelSize: formData?.labelSize,
      labelFiletype: formData?.labelFiletype,
      packingLists: formData?.packingLists,
      spreadsheetExport: formData?.spreadsheetExport,
      addressCorrection: formData?.addressCorrection,
    };
    try {
      await updateSettings(submitData)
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
    <div className="general-settings-page">
      {/* Header */}
      <div className="general-header">
        <div className="header-left" onClick={() => navigate('/settings')}>
          <img src={ArrowBack} alt="" />
          <div className="page-title">General Settings</div>
        </div>
        <Avatar isOnline={false} username={'A'} />
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <Form ref={formRef} onSubmit={handleSaveChanges}>
            {/* Label Size */}
            <div className="setting-group">
              <div className="setting-title">Label Size</div>
              <div className="setting-description">
                Choose standard 4×6" labels or 2×7" labels for small label printers.{' '}
                <span className="warning">Warning:</span> The 2×7" label size is only available for USPS shipments and
                it does not support rubber stamps, customs forms for international or military shipments, packing lists
                or gift messages, or ZPL format, so those features will be disabled when 2×7" is selected.{' '}
                <a href="#" className="learn-more">
                  Learn more about 2×7" labels!
                </a>
              </div>
              <FormItem name="labelSize" className="setting-select">
                <Selector
                  name="labelSize"
                  className="selector1"
                  comment='For regular desktop printers and label printers like the Brother QL-1000 models, Dymo 4XL, or Zebra that print 4x6" labels'
                  options={[
                    { value: '4X6', label: '4×6" labels' },
                    { value: '8.5X11', label: '8.5×11" labels' },
                  ]}
                />
              </FormItem>
            </div>

            {/* Label Filetype */}
            <div className="setting-group">
              <div className="setting-title">Label Filetype</div>
              <div className="setting-description">
                This is the file format your labels will be generated in. Don't choose ZPL unless you know how to open
                those files!
              </div>
              <FormItem name="labelFiletype" className="setting-select">
                <Selector
                  className="selector2"
                  name="labelFiletype"
                  options={[
                    { value: 'pdf', label: 'PDF (Recommended)' },
                    { value: 'zpl', label: 'ZPL' },
                  ]}
                />
              </FormItem>
            </div>

            {/* Packing Lists and Gift Messages */}
            <div className="setting-group">
              <div className="setting-title">Packing Lists and Gift Messages</div>
              <div className="setting-description">
                Print packing lists and/or gift messages for every label created from an integration. Not available when
                creating single labels from the form or uploading spreadsheets. Packing lists will be generated when
                buying labels or when you reload any previously purchased labels. Gift Messages will only be created if
                the order has one.{' '}
                <a href="#" className="learn-more">
                  Learn more!
                </a>
              </div>
              <FormItem name="packingLists" className="setting-select">
                <Selector
                  className="selector2"
                  name="packingLists"
                  options={[
                    { value: 'disable', label: 'Disabled' },
                    { value: 'packing', label: 'Packing Lists Only' },
                    { value: 'gift', label: 'Gift Messages Only' },
                    { value: 'both', label: 'Both' },
                  ]}
                />
              </FormItem>
            </div>

            {/* Spreadsheet Export Filetype */}
            <div className="setting-group">
              <div className="setting-title">Spreadsheet Export Filetype</div>
              <div className="setting-description">
                This is the format any reports or exports that you download will be in. XLSX allows for richer
                formatting, and prevents applications like Excel from automatically turning tracking numbers into
                scientific notation.
              </div>
              <FormItem name="spreadsheetExport" className="setting-select">
                <Selector
                  className="selector2"
                  name="spreadsheetExport"
                  options={[
                    { value: 'xlsx', label: 'XLSX (Recommended)' },
                    { value: 'csv', label: 'CSV' },
                  ]}
                />
              </FormItem>
            </div>

            {/* Enable Automatic Address Correction */}
            <div className="setting-group">
              <div className="setting-title">Enable Automatic Address Correction</div>
              <div className="setting-description">
                This feature automatically sends every address to USPS and corrects it if USPS offers any suggestions.
                In rare occasions, USPS may have faulty data which results in an undeliverable package. This is
                particularly the case for Puerto Rico. Otherwise, 99% of the time this feature will help you lessen
                invalid addresses!{' '}
                <a href="#" className="learn-more">
                  Learn more here.
                </a>
              </div>
              <FormItem name="addressCorrection" className="setting-select">
                <Selector
                  className="selector2"
                  name="addressCorrection"
                  options={[
                    { value: 'enable', label: 'Enabled' },
                    { value: 'disable', label: 'Disabled' },
                  ]}
                />
              </FormItem>
            </div>

            <div className="save-button-container">
              <Button loading={isLoading} type="submit" className="save-button">
                Save Changes
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
