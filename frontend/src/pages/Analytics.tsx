import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import ChatDrawer from '@/components/ChatDrawer';
import KPICards from '@/components/KPICards';

interface Invoice {
  customer_phone: string;
  invoice_id: string;
  invoice_timestamp: string;
  total_amount: number;
}

interface Store {
  store_id: string;
  name: string;
}

interface WhatsAppEvent {
  id: string;
  type: 'message' | 'status';
  timestamp: string;
  from?: string;
  text?: string;
  status?: string;
  recipient?: string;
}

interface WhatsAppLog {
  timestamp: string;
  level: string;
  message: string;
}

interface WhatsAppUserAnalytics {
  user: string;
  messages_received: number;
  last_message_text: string;
  last_message_time: string;
  statuses: {
    sent: number;
    delivered: number;
    read: number;
    failed: number;
    other: number;
  };
  last_status: string;
  last_status_time: string;
}

interface KPIData {
  totalCustomers: number;
  repeatCustomerRate: number;
  avgTransactionValue: number;
  newCustomersThisMonth: number;
}

interface Customer {
  phone: string;
}

const Analytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'whatsapp'>('invoices');
  const [selectedStore, setSelectedStore] = useState<string>('');
  const [stores, setStores] = useState<Store[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingStores, setLoadingStores] = useState(true);
  const [filters, setFilters] = useState({
    phone: '',
    invoiceId: '',
    timestamp: '',
    minAmount: ''
  });

  // WhatsApp state
  const [whatsappEvents, setWhatsappEvents] = useState<WhatsAppEvent[]>([]);
  const [whatsappLogs, setWhatsappLogs] = useState<WhatsAppLog[]>([]);
  const [whatsappAnalytics, setWhatsappAnalytics] = useState<WhatsAppUserAnalytics[]>([]);
  const [whatsappLoading, setWhatsappLoading] = useState(false);

  // Chat drawer state
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  // KPI state
  const [kpiData, setKpiData] = useState<KPIData | null>(null);
  const [kpiLoading, setKpiLoading] = useState(false);

  // Customers state
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customersLoading, setCustomersLoading] = useState(false);

  // Load authenticated store on component mount
  useEffect(() => {
    const authenticatedStoreId = localStorage.getItem('bb_store_id');
    
    if (authenticatedStoreId) {
      // Use authenticated store_id
      setSelectedStore(authenticatedStoreId);
      setStores([{ store_id: authenticatedStoreId, name: `Store ${authenticatedStoreId}` }]);
      setLoadingStores(false);
    } else {
      // Fallback: fetch all stores if no auth
      const fetchStores = async () => {
        try {
          const token = localStorage.getItem('bb_token');
          const response = await fetch('/api/analytics/stores', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (response.ok) {
            const data = await response.json();
            setStores(data);
          }
        } catch (error) {
          console.error('Error fetching stores:', error);
        } finally {
          setLoadingStores(false);
        }
      };
      fetchStores();
    }
  }, []);

  // Load invoices for selected store
  const loadInvoices = async () => {
    if (!selectedStore) return;
    
    setLoading(true);
    try {
      const token = localStorage.getItem('bb_token');
      const response = await fetch(`/api/analytics/invoices?storeId=${selectedStore}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setInvoices(data);
      }
    } catch (error) {
      console.error('Error fetching invoices:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter invoices client-side
  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice => {
      const phoneMatch = !filters.phone || invoice.customer_phone.includes(filters.phone);
      const invoiceIdMatch = !filters.invoiceId || invoice.invoice_id.includes(filters.invoiceId);
      const timestampMatch = !filters.timestamp || invoice.invoice_timestamp.includes(filters.timestamp);
      const amountMatch = !filters.minAmount || invoice.total_amount >= parseFloat(filters.minAmount);
      
      return phoneMatch && invoiceIdMatch && timestampMatch && amountMatch;
    });
  }, [invoices, filters]);

  const clearFilters = () => {
    setFilters({
      phone: '',
      invoiceId: '',
      timestamp: '',
      minAmount: ''
    });
  };

  // WhatsApp functions
  const loadWhatsAppEvents = async () => {
    setWhatsappLoading(true);
    try {
      const token = localStorage.getItem('bb_token');
      const response = await fetch('/api/whatsapp/events?format=json', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setWhatsappEvents(data);
      }
    } catch (error) {
      console.error('Error fetching WhatsApp events:', error);
    } finally {
      setWhatsappLoading(false);
    }
  };

  const loadWhatsAppLogs = async () => {
    setWhatsappLoading(true);
    try {
      const token = localStorage.getItem('bb_token');
      const response = await fetch('/api/whatsapp/logs?format=json', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setWhatsappLogs(data);
      }
    } catch (error) {
      console.error('Error fetching WhatsApp logs:', error);
    } finally {
      setWhatsappLoading(false);
    }
  };

  const loadWhatsAppAnalytics = async () => {
    setWhatsappLoading(true);
    try {
      const token = localStorage.getItem('bb_token');
      const response = await fetch('/api/whatsapp/analytics?format=json', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setWhatsappAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching WhatsApp analytics:', error);
    } finally {
      setWhatsappLoading(false);
    }
  };

  const openChat = (userId: string) => {
    setSelectedUserId(userId);
    setChatDrawerOpen(true);
  };

  const closeChat = () => {
    setChatDrawerOpen(false);
    setSelectedUserId('');
  };

  // Load KPIs for selected store
  const loadKPIs = async () => {
    if (!selectedStore) return;
    
    setKpiLoading(true);
    try {
      const token = localStorage.getItem('bb_token');
      const response = await fetch(`/api/analytics/kpis?storeId=${selectedStore}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setKpiData(data);
      }
    } catch (error) {
      console.error('Error fetching KPIs:', error);
    } finally {
      setKpiLoading(false);
    }
  };

  // Load KPIs when store changes
  useEffect(() => {
    if (selectedStore) {
      loadKPIs();
    }
  }, [selectedStore]);

  // Load customers for selected store
  const loadCustomers = async () => {
    if (!selectedStore) return;
    
    setCustomersLoading(true);
    try {
      const token = localStorage.getItem('bb_token');
      const response = await fetch(`/api/whatsapp/customers?storeId=${selectedStore}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setCustomers(data);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setCustomersLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Store Invoices</h1>
        
        {/* KPI Cards */}
        <KPICards data={kpiData} loading={kpiLoading} />
        
        {/* Top row: Store dropdown, Load button, Showing count */}
        <div className="flex items-center gap-4 mb-6">
          <select
            value={selectedStore}
            onChange={(e) => setSelectedStore(e.target.value)}
            disabled={true}
            className="px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-900 cursor-not-allowed"
          >
            {loadingStores ? (
              <option>Loading stores...</option>
            ) : (
              stores.map(store => (
                <option key={store.store_id} value={store.store_id}>
                  {store.name} ({store.store_id})
                </option>
              ))
            )}
          </select>
          
          <Button
            onClick={loadInvoices}
            disabled={loading || !selectedStore}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2"
          >
            {loading ? 'Loading...' : 'Load Invoices'}
          </Button>
          
          <span className="text-gray-600 text-sm">
            Showing {filteredInvoices.length} of {invoices.length}
          </span>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('invoices')}
            className={`px-4 py-2 font-medium text-sm ${
              activeTab === 'invoices'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Invoices
          </button>
          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`px-4 py-2 font-medium text-sm ${
              activeTab === 'whatsapp'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            WhatsApp
          </button>
        </div>

        {activeTab === 'invoices' && (
          <>
            {/* Filter row */}
            <div className="flex items-center gap-4 mb-6">
              <input
                type="text"
                placeholder="Filter phone..."
                value={filters.phone}
                onChange={(e) => setFilters({...filters, phone: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              
              <input
                type="text"
                placeholder="Filter invoice id..."
                value={filters.invoiceId}
                onChange={(e) => setFilters({...filters, invoiceId: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              
              <input
                type="text"
                placeholder="Filter timestamp..."
                value={filters.timestamp}
                onChange={(e) => setFilters({...filters, timestamp: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              
              <input
                type="number"
                placeholder="Min amount..."
                value={filters.minAmount}
                onChange={(e) => setFilters({...filters, minAmount: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              
              <Button
                onClick={clearFilters}
                variant="outline"
                className="px-4 py-2"
              >
                Clear Filters
              </Button>
            </div>
          </>
        )}

        {activeTab === 'invoices' && (
          /* Invoices Table */
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                      Loading invoices...
                    </td>
                  </tr>
                ) : filteredInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                      {invoices.length === 0 ? 'No invoices found. Click "Load Invoices" to fetch data.' : 'No invoices match the current filters.'}
                    </td>
                  </tr>
                ) : (
                  filteredInvoices.map((invoice, index) => (
                    <tr key={invoice.invoice_id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {invoice.customer_phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {invoice.invoice_id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(invoice.invoice_timestamp).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ₹{invoice.total_amount.toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'whatsapp' && (
          /* WhatsApp Dashboard */
          <div className="space-y-6">
            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button onClick={loadWhatsAppEvents} disabled={whatsappLoading} className="bg-green-600 hover:bg-green-700">
                {whatsappLoading ? 'Loading...' : 'Load Events'}
              </Button>
              <Button onClick={loadWhatsAppLogs} disabled={whatsappLoading} className="bg-blue-600 hover:bg-blue-700">
                {whatsappLoading ? 'Loading...' : 'Load Logs'}
              </Button>
              <Button onClick={loadWhatsAppAnalytics} disabled={whatsappLoading} className="bg-purple-600 hover:bg-purple-700">
                {whatsappLoading ? 'Loading...' : 'Load Analytics'}
              </Button>
              <Button onClick={loadCustomers} disabled={customersLoading} className="bg-green-600 hover:bg-green-700">
                {customersLoading ? 'Loading...' : 'Customers'}
              </Button>
            </div>

            {/* Events Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Events ({whatsappEvents.length})</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">From</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Text/Status</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {whatsappEvents.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                          No events found. Click "Load Events" to fetch data.
                        </td>
                      </tr>
                    ) : (
                      whatsappEvents.map((event, index) => (
                        <tr key={event.id || index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-2 text-sm">
                            <span className={`px-2 py-1 rounded text-xs ${
                              event.type === 'message' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                            }`}>
                              {event.type}
                            </span>
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-900">{event.from || event.recipient || 'N/A'}</td>
                          <td className="px-4 py-2 text-sm text-gray-900">{event.text || event.status || 'N/A'}</td>
                          <td className="px-4 py-2 text-sm text-gray-500">{new Date(event.timestamp).toLocaleString()}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Logs Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">System Logs ({whatsappLogs.length})</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm max-h-64 overflow-y-auto">
                {whatsappLogs.length === 0 ? (
                  <div className="text-gray-500">No logs found. Click "Load Logs" to fetch data.</div>
                ) : (
                  whatsappLogs.map((log, index) => (
                    <div key={index} className="mb-1">
                      <span className="text-gray-400">[{log.timestamp}]</span>
                      <span className={`ml-2 ${
                        log.level === 'ERROR' ? 'text-red-400' : 
                        log.level === 'WARN' ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {log.level}
                      </span>
                      <span className="ml-2">{log.message}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Customers Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Customers ({customers.length})</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Customer Phone</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {customers.length === 0 ? (
                      <tr>
                        <td colSpan={2} className="px-4 py-8 text-center text-gray-500">
                          No customers found. Click "Customers" to fetch data.
                        </td>
                      </tr>
                    ) : (
                      customers.map((customer, index) => (
                        <tr key={customer.phone} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-2 text-sm text-gray-900">{customer.phone}</td>
                          <td className="px-4 py-2 text-sm">
                            <button
                              onClick={() => openChat(customer.phone)}
                              className="text-blue-600 hover:text-blue-800 p-1 rounded"
                              title="Open chat"
                            >
                              💬
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Analytics Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">User Analytics ({whatsappAnalytics.length})</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Messages</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Last Message</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status Counts</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Last Status</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {whatsappAnalytics.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                          No analytics found. Click "Load Analytics" to fetch data.
                        </td>
                      </tr>
                    ) : (
                      whatsappAnalytics.map((user, index) => (
                        <tr key={user.user} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-2 text-sm font-medium text-gray-900">{user.user}</td>
                          <td className="px-4 py-2 text-sm text-gray-900">{user.messages_received}</td>
                          <td className="px-4 py-2 text-sm text-gray-900">
                            <div className="max-w-xs truncate">{user.last_message_text}</div>
                            <div className="text-xs text-gray-500">{new Date(user.last_message_time).toLocaleString()}</div>
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-900">
                            <div className="flex gap-1 text-xs">
                              <span className="bg-green-100 text-green-800 px-1 rounded">S:{user.statuses.sent}</span>
                              <span className="bg-blue-100 text-blue-800 px-1 rounded">D:{user.statuses.delivered}</span>
                              <span className="bg-purple-100 text-purple-800 px-1 rounded">R:{user.statuses.read}</span>
                              <span className="bg-red-100 text-red-800 px-1 rounded">F:{user.statuses.failed}</span>
                            </div>
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-900">
                            <div>{user.last_status}</div>
                            <div className="text-xs text-gray-500">{new Date(user.last_status_time).toLocaleString()}</div>
                          </td>
                          <td className="px-4 py-2 text-sm text-gray-900">
                            <button
                              onClick={() => openChat(user.user)}
                              className="inline-flex items-center justify-center w-8 h-8 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                              title="Open chat"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chat Drawer */}
      <ChatDrawer
        isOpen={chatDrawerOpen}
        onClose={closeChat}
        userId={selectedUserId}
      />
    </div>
  );
};

export default Analytics;
