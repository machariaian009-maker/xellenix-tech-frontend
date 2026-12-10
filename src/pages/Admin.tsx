
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config/api';
import {
  ShieldCheck,
  LogIn,
  LogOut,
  RefreshCw,
  Search,
  Download,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3
} from 'lucide-react';

const TOKEN_KEY = 'xellenix_admin_token';

type RequestStatus =
  | 'New'
  | 'Contacted'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

interface AdminRequest {
  id: number;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  websitePackage: string;
  status: RequestStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface RequestsResponse {
  success: boolean;
  results: AdminRequest[];
  page: number;
  limit: number;
  total: number;
  statusCounts: Record<string, number>;
  message?: string;
}

const statuses: RequestStatus[] = [
  'New',
  'Contacted',
  'In Progress',
  'Completed',
  'Cancelled'
];

function Admin() {
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) || ''
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [requests, setRequests] = useState<AdminRequest[]>([]);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);

  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setRequests([]);
    setStatusCounts({});
    setTotal(0);
    setPassword('');
    setNotice('');
    setError('');
  };

  const loadRequests = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '20'
      });

      if (statusFilter !== 'All') {
        params.set('status', statusFilter);
      }

      if (appliedSearch) {
        params.set('search', appliedSearch);
      }

      const response = await fetch(
        `${API_URL}/requests?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.status === 401) {
        logout();
        setError('Your admin session has expired. Please log in again.');
        return;
      }

      const data: RequestsResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load requests.');
      }

      setRequests(data.results);
      setStatusCounts(data.statusCounts || {});
      setTotal(data.total);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load requests.'
      );
    } finally {
      setLoading(false);
    }
  }, [token, page, statusFilter, appliedSearch]);

  useEffect(() => {
    if (token) {
      void loadRequests();
    }
  }, [token, loadRequests]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.token) {
        throw new Error(data.message || 'Admin login failed.');
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword('');
      setPage(1);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to log in.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const applySearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const updateStatus = async (
    requestId: number,
    newStatus: RequestStatus
  ) => {
    setSavingId(requestId);
    setError('');
    setNotice('');

    try {
      const response = await fetch(
        `${API_URL}/requests/${requestId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status: newStatus })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update request.');
      }

      setNotice(`Request #${requestId} updated to ${newStatus}.`);
      await loadRequests();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to update request.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const exportRequests = async () => {
    setExporting(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/requests/export.csv`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.status === 401) {
        logout();
        throw new Error('Your admin session has expired. Please log in again.');
      }

      if (!response.ok) {
        throw new Error('Unable to export requests.');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = 'xellenix-website-requests.csv';

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Export failed.'
      );
    } finally {
      setExporting(false);
    }
  };

  if (!token) {
    return (
      <section className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-icon">
            <ShieldCheck size={35} />
          </div>

          <span className="section-label">PRIVATE AREA</span>
          <h1>Admin Login</h1>
          <p>Sign in to manage Xellenix customer enquiries.</p>

          {error && (
            <div className="admin-alert error" role="alert">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label htmlFor="adminEmail">Administrator Email</label>
            <input
              id="adminEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter administrator email"
              autoComplete="username"
              required
            />

            <label htmlFor="adminPassword">Password</label>
            <input
              id="adminPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              autoComplete="current-password"
              required
            />

            <button
              className="primary-button admin-login-button"
              type="submit"
              disabled={loginLoading}
            >
              {loginLoading ? 'Signing in...' : 'Sign In'}
              <LogIn size={18} />
            </button>
          </form>

          <small>
            Authorized administrators only.
          </small>
        </div>
      </section>
    );
  }

  const totalPages = Math.max(1, Math.ceil(total / 20));

  return (
    <section className="admin-page">
      <div className="admin-header">
        <div>
          <span className="section-label">XELLENIX MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Manage your website project enquiries.</p>
        </div>

        <div className="admin-header-actions">
          <Link to="/reports" className="admin-outline-button">
            <BarChart3 size={17} />
            View Reports
          </Link>

          <button
            className="admin-outline-button"
            onClick={() => void loadRequests()}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            className="admin-outline-button"
            onClick={() => void exportRequests()}
            disabled={exporting}
          >
            <Download size={17} />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>

          <button className="admin-logout-button" onClick={logout}>
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-alert error" role="alert">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {notice && (
        <div className="admin-alert success" role="status">
          <CheckCircle size={18} />
          {notice}
        </div>
      )}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <ClipboardList />
          <span>Total Enquiries</span>
          <strong>{total}</strong>
        </div>

        <div className="admin-stat-card">
          <Clock />
          <span>New</span>
          <strong>{statusCounts.New || 0}</strong>
        </div>

        <div className="admin-stat-card">
          <RefreshCw />
          <span>In Progress</span>
          <strong>{statusCounts['In Progress'] || 0}</strong>
        </div>

        <div className="admin-stat-card">
          <CheckCircle />
          <span>Completed</span>
          <strong>{statusCounts.Completed || 0}</strong>
        </div>
      </div>

      <div className="admin-requests-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Customer Enquiries</h2>
            <p>{total} matching record(s)</p>
          </div>
        </div>

        <div className="admin-filters">
          <form onSubmit={applySearch} className="admin-search">
            <Search size={18} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers, businesses or email..."
            />
            <button type="submit">Search</button>
          </form>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter requests by status"
          >
            <option value="All">All statuses</option>
            {statuses.map((status) => (
              <option value={status} key={status}>{status}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="admin-loading">
            <RefreshCw className="admin-spinner" />
            Loading enquiries...
          </div>
        ) : requests.length === 0 ? (
          <div className="admin-empty">
            <ClipboardList size={35} />
            <h3>No enquiries found</h3>
            <p>New customer requests will appear here.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Business</th>
                  <th>Package</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Update</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <strong>{request.fullName}</strong>
                      <small>{request.email}</small>
                      <small>{request.phone}</small>
                    </td>

                    <td>
                      <strong>{request.businessName}</strong>
                      <small>{request.businessType}</small>
                    </td>

                    <td>
                      <span className="admin-package">
                        {request.websitePackage}
                      </span>
                    </td>

                    <td>
                      {new Date(request.createdAt).toLocaleDateString()}
                    </td>

                    <td>
                      <span className={`status-pill status-${request.status
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}>
                        {request.status}
                      </span>
                    </td>

                    <td>
                      <select
                        value={request.status}
                        disabled={savingId === request.id}
                        onChange={(e) =>
                          void updateStatus(
                            request.id,
                            e.target.value as RequestStatus
                          )
                        }
                        aria-label={`Update status for request ${request.id}`}
                      >
                        {statuses.map((status) => (
                          <option value={status} key={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      {savingId === request.id && (
                        <small>Saving...</small>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="admin-pagination">
          <button
            className="admin-outline-button"
            disabled={page <= 1 || loading}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </button>

          <span>Page {page} of {totalPages}</span>

          <button
            className="admin-outline-button"
            disabled={page >= totalPages || loading}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <p className="admin-security-note">
        Your admin access token is stored in this browser and expires
        after one hour. Sign out when finished, especially on shared devices.
      </p>
    </section>
  );
}

export default Admin;
