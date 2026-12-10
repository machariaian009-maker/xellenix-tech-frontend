
import { useCallback, useEffect, useState } from 'react';
import { API_URL } from '../config/api';
import {
  Activity,
  Users,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  TrendingUp,
  BarChart3,
  PieChart
} from 'lucide-react';


const TOKEN_KEY = 'xellenix_admin_token';

interface Totals {
  totalRequests: number;
  totalClients: number;
  newRequests: number;
  inProgress: number;
  completed: number;
  cancelled: number;
}

interface MonthlyData {
  month: string;
  requests: number;
}

interface Breakdown {
  name: string;
  requests: number;
}

interface AnalyticsData {
  success: boolean;
  totals: Totals;
  monthly: MonthlyData[];
  businessTypes: Breakdown[];
  packages: Breakdown[];
}

const emptyTotals: Totals = {
  totalRequests: 0,
  totalClients: 0,
  newRequests: 0,
  inProgress: 0,
  completed: 0,
  cancelled: 0
};

function StatCard({
  title,
  value,
  icon: Icon,
  description
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  description: string;
}) {
  return (
    <div className="report-stat-card">
      <div className="report-stat-top">
        <span>{title}</span>
        <Icon size={21} />
      </div>
      <h2>{value.toLocaleString()}</h2>
      <p>{description}</p>
    </div>
  );
}

function BreakdownList({
  title,
  icon: Icon,
  data
}: {
  title: string;
  icon: React.ElementType;
  data: Breakdown[];
}) {
  const maximum = Math.max(...data.map(item => Number(item.requests)), 1);

  return (
    <section className="report-panel">
      <div className="report-panel-heading">
        <Icon size={21} />
        <h3>{title}</h3>
      </div>

      {data.length === 0 ? (
        <p className="report-muted">No data available yet.</p>
      ) : (
        <div className="report-breakdown">
          {data.map((item, index) => (
            <div className="report-breakdown-item" key={`${item.name}-${index}`}>
              <div className="report-breakdown-label">
                <span>{item.name || 'Unspecified'}</span>
                <strong>{Number(item.requests)}</strong>
              </div>

              <div className="report-progress-track">
                <div
                  className="report-progress-fill"
                  style={{
                    width: `${(Number(item.requests) / maximum) * 100}%`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function Reports() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
    const token = localStorage.getItem(TOKEN_KEY);
      console.log('Reports token available:', Boolean(token));

      if (!token) {
        throw new Error('Admin session not found. Please log in again.');
      }

      const response = await fetch(`${API_URL}/analytics/overview`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to load reports.');
      }

      setAnalytics(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const totals = analytics?.totals ?? emptyTotals;

  const monthlyMaximum = Math.max(
    ...(analytics?.monthly.map(item => Number(item.requests)) ?? [0]),
    1
  );

  const formatMonth = (month: string) => {
    const date = new Date(`${month}-01T00:00:00`);
    return date.toLocaleDateString('en', {
      month: 'short',
      year: '2-digit'
    });
  };

  return (
    <main className="reports-page">
      <div className="reports-header">
        <div>
          <span className="reports-eyebrow">XELLENIX BUSINESS INTELLIGENCE</span>
          <h1>Reports & Analytics</h1>
          <p>Monitor enquiries, clients and website project performance.</p>
        </div>

        <button
          className="report-refresh-btn"
          onClick={loadAnalytics}
          disabled={loading}
        >
          <RefreshCw size={17} className={loading ? 'report-spinning' : ''} />
          {loading ? 'Loading...' : 'Refresh reports'}
        </button>
      </div>

      {error && (
        <div className="report-error">
          <XCircle size={19} />
          <span>{error}</span>
          <button onClick={loadAnalytics}>Try again</button>
        </div>
      )}

      {loading && !analytics ? (
        <div className="report-loading">
          <Activity size={28} className="report-spinning" />
          <p>Loading your business analytics...</p>
        </div>
      ) : (
        <>
          <section className="report-stats-grid">
            <StatCard
              title="Total Requests"
              value={totals.totalRequests}
              icon={ClipboardList}
              description="All website project enquiries"
            />

            <StatCard
              title="Total Clients"
              value={totals.totalClients}
              icon={Users}
              description="Unique client email addresses"
            />

            <StatCard
              title="New Requests"
              value={totals.newRequests}
              icon={Clock}
              description="Awaiting follow-up"
            />

            <StatCard
              title="In Progress"
              value={totals.inProgress}
              icon={Activity}
              description="Currently being handled"
            />

            <StatCard
              title="Completed"
              value={totals.completed}
              icon={CheckCircle}
              description="Successfully completed requests"
            />

            <StatCard
              title="Cancelled"
              value={totals.cancelled}
              icon={XCircle}
              description="Cancelled requests"
            />
          </section>

          <section className="report-panel report-monthly-panel">
            <div className="report-panel-heading">
              <TrendingUp size={21} />
              <h3>Monthly Request Trends</h3>
            </div>

            {!analytics?.monthly.length ? (
              <p className="report-muted">No monthly data available yet.</p>
            ) : (
              <div className="report-monthly-chart">
                {analytics.monthly.map((item, index) => (
                  <div className="report-month-column" key={`${item.month}-${index}`}>
                    <strong>{Number(item.requests)}</strong>
                    <div className="report-month-bar-area">
                      <div
                        className="report-month-bar"
                        style={{
                          height: `${Math.max(
                            (Number(item.requests) / monthlyMaximum) * 100,
                            3
                          )}%`
                        }}
                      />
                    </div>
                    <span>{formatMonth(item.month)}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="report-breakdown-grid">
            <BreakdownList
              title="Requests by Business Type"
              icon={BarChart3}
              data={analytics?.businessTypes ?? []}
            />

            <BreakdownList
              title="Popular Website Packages"
              icon={PieChart}
              data={analytics?.packages ?? []}
            />
          </section>

          <div className="report-footer">
            <span>Powered by Xellenix Tech Solutions</span>
            <span>Live data from your database</span>
          </div>
        </>
      )}
    </main>
  );
}
