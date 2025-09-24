import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Menu,
  MenuItem,
  Chip
} from '@mui/material';
import {
  Close,
  Search,
  Refresh,
  KeyboardArrowDown,
  UnfoldMore
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import { useGetConnectionListMutation } from 'api/connectionApi';
import './Import.scss';

const ImportOrders = () => {
  const navigate = useNavigate();
  const [getConnectionList] = useGetConnectionListMutation();
  const connectionList = useSelector((state: RootState) => state.connection.connectionList);
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [bulkMenuAnchor, setBulkMenuAnchor] = useState<null | HTMLElement>(null);

  // Mock data for orders
  const [orders] = useState([
    {
      id: '1',
      orderDate: '06/04/2025 3:52 AM',
      orderItems: '1x T-Shirt',
      orderItemsDetailed: '1x T-Shirt',
      orderItemsSku: '',
      address: 'John Smith\n1233 Remount Road 1\nCharleston\nSC 29406',
      fullName: 'John Smith',
      status: 'Get Rates'
    },
    {
      id: '2',
      orderDate: '06/05/2025 11:18 AM',
      orderItems: '1x Hoodie',
      orderItemsDetailed: '1x T-Shirt',
      orderItemsSku: '',
      address: 'Emily Carter\n742 Maple Avenue Apt 4B\nNewark NJ\n07102',
      fullName: 'Emily Carter',
      status: 'Get Rates'
    }
  ]);

  useEffect(() => {
    getConnectionList();
  }, []);

  const handleClose = () => {
    navigate('/settings/integrations');
  };

  const handleRefreshData = () => {
    console.log('Refreshing data...');
  };

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(orders.map(order => order.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleSelectOrder = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders(prev => [...prev, orderId]);
    } else {
      setSelectedOrders(prev => prev.filter(id => id !== orderId));
    }
  };

  const handleBulkActions = (event: React.MouseEvent<HTMLElement>) => {
    setBulkMenuAnchor(event.currentTarget);
  };

  const handleBulkMenuClose = () => {
    setBulkMenuAnchor(null);
  };

  const getIntegrationName = () => {
    return id ? id.charAt(0).toUpperCase() + id.slice(1) : 'Integration';
  };

  const isAllSelected = selectedOrders.length === orders.length && orders.length > 0;
  const isIndeterminate = selectedOrders.length > 0 && selectedOrders.length < orders.length;

  return (
    <Box className="import-orders-page">
      {/* Header */}
      <Box className="import-header">
        <Typography variant="h6" className="page-title">
          Import From {getIntegrationName()}
        </Typography>
        <IconButton onClick={handleClose} className="close-button">
          <Close />
        </IconButton>
      </Box>

      {/* Search and Actions Bar */}
      <Box className="search-actions-bar">
        <Box className="search-section">
          <Typography className='search-label'>
            Search by Name, Email, OrderID, Items, etc...
          </Typography>
          <Box className="search-action">
            <TextField
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              InputProps={{
                endAdornment: (
                  <IconButton onClick={handleSearch} className="search-button">
                    <Search />
                  </IconButton>
                )
              }}
            />
            <Box className="actions-section">
              <Button
                startIcon={<Refresh />}
                onClick={handleRefreshData}
                className="refresh-button"
              >
                Refresh Data
              </Button>

              <Button
                variant="contained"
                endIcon={<KeyboardArrowDown />}
                onClick={handleBulkActions}
                disabled={selectedOrders.length === 0}
                className="bulk-actions-button"
              >
                Bulk Actions
              </Button>

              <Typography variant="body2" className="selection-count">
                {selectedOrders.length > 0 ? `${selectedOrders.length} Orders Selected` : 'No Orders Selected'}
              </Typography>
            </Box>
          </Box>
        </Box>


      </Box>

      {/* Orders Table */}
      <TableContainer component={Paper} className="orders-table-container">
        <Table className="orders-table">
          <TableHead>
            <TableRow className="table-header">
              <TableCell className="checkbox-cell">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="header-checkbox"
                />
              </TableCell>
              <TableCell className="actions-header">
                Actions
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
              <TableCell className="order-data-header">
                Order Data
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
              <TableCell className="order-items-header">
                Order Items (Detailed)
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
              <TableCell className="order-items-simple-header">
                Order Items
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
              <TableCell className="order-items-sku-header">
                Order Items (SKU-only)
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
              <TableCell className="address-header">
                Address
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
              <TableCell className="full-name-header">
                Full Name
                <IconButton size="small">
                  <UnfoldMore />
                </IconButton>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="table-row">
                <TableCell className="checkbox-cell">
                  <Checkbox
                    checked={selectedOrders.includes(order.id)}
                    onChange={(e) => handleSelectOrder(order.id, e.target.checked)}
                    className="row-checkbox"
                  />
                </TableCell>
                <TableCell className="actions-cell">
                  <Box className="action-buttons">
                    <Chip
                      label="Get Rates"
                      className="get-rates-chip"
                      size="small"
                    />
                    <Chip
                      label="Ignore"
                      className="ignore-chip"
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </TableCell>
                <TableCell className="order-data-cell">
                  {order.orderDate}
                </TableCell>
                <TableCell className="order-items-detailed-cell">
                  {order.orderItemsDetailed}
                </TableCell>
                <TableCell className="order-items-cell">
                  {order.orderItems}
                </TableCell>
                <TableCell className="order-items-sku-cell">
                  {order.orderItemsSku || '-'}
                </TableCell>
                <TableCell className="address-cell">
                  <Typography variant="body2" className="address-text">
                    {order.address.split('\n').map((line, index) => (
                      <span key={index}>
                        {line}
                        {index < order.address.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </Typography>
                </TableCell>
                <TableCell className="full-name-cell">
                  {order.fullName}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Bulk Actions Menu */}
      <Menu
        anchorEl={bulkMenuAnchor}
        open={Boolean(bulkMenuAnchor)}
        onClose={handleBulkMenuClose}
        className="bulk-actions-menu"
      >
        <MenuItem onClick={handleBulkMenuClose}>Get Rates for Selected</MenuItem>
        <MenuItem onClick={handleBulkMenuClose}>Ignore Selected</MenuItem>
        <MenuItem onClick={handleBulkMenuClose}>Export Selected</MenuItem>
      </Menu>
    </Box>
  );
};

export default ImportOrders;