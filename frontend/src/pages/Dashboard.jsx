import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, CheckCircle2, AlertTriangle, AlertCircle, PackageCheck, Zap, ArrowRight, HeartPulse, Clock, Activity, Layers, ShieldAlert, Database } from 'lucide-react';
import StatCard from '../components/StatCard';
import MachineCard from '../components/MachineCard';
import AlertCard from '../components/AlertCard';

export default function Dashboard({ 
  machines = [], 
  alerts = [], 
  productionSummary = {}, 
  activityLogs = [],
  onResolveAlert,
  onOpenAnomalyModal,
  onResetSingleMachine,
  isOffline = false
}) {
  const navigate = useNavigate();

  const total = machines.length;
  const normal = machines.filter(m => m.status === 'Normal').length;
  const warning = machines.filter(m => m.status === 'Warning').length;
  const critical = machines.filter(m => m.status === 'Critical').length;
  const activeAlerts = alerts.filter(a => a.status === 'Active');

  const healthScore = productionSummary.health_score || 84;
  const healthStatus = productionSummary.health_status || (critical > 0 ? 'Critical' : warning > 0 ? 'Attention Required' : 'Healthy');

  const healthBadgeStyles = {
    Healthy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    'Attention Required': 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    Critical: 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500/40 animate-pulse'
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-slate-900 dark:text-white">
      
      {/* Top Overall Factory Health Indicator Banner */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm transition-colors duration-200">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl text-white shadow-md shadow-blue-500/20">
            <HeartPulse className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-bold text-base text-slate-900 dark:text-white">Overall Factory Health</h2>
              <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${healthBadgeStyles[healthStatus]}`}>
                {healthStatus.toUpperCase()} ({healthScore}/100)
              </span>

              {/* Edge Processing Badge */}
              <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30">
                ⚡ EDGE PROCESSING ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center space-x-2">
              <span>Integrated OEE Efficiency, Machine Risk Scores, Active Alerts, & Energy Consumption Metrics</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate('/incidents')}
            className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 font-bold text-xs rounded-xl transition flex items-center space-x-1.5"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>AI Incidents ({warning + critical})</span>
          </button>
          <button
            onClick={() => navigate('/digital-twin')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs rounded-xl border border-slate-200 dark:border-slate-700 transition flex items-center space-x-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>2D Digital Twin Floor</span>
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Top 8 KPI Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <StatCard title="Total Units" value={total} subtitle="Fleet inventory" icon={Cpu} />
        <StatCard title="Normal" value={normal} subtitle="Optimal metrics" icon={CheckCircle2} />
        <StatCard title="Warning" value={warning} subtitle="Needs inspection" icon={AlertTriangle} />
        <StatCard title="Critical" value={critical} subtitle="Urgent action" icon={AlertCircle} />
        <StatCard title="Production" value={`${(productionSummary.produced_output || 5140).toLocaleString()}`} subtitle={`Target: ${(productionSummary.target_output || 5770).toLocaleString()}`} icon={PackageCheck} />
        <StatCard title="Efficiency" value={`${productionSummary.efficiency || 89.1}%`} subtitle="OEE Performance" icon={Zap} />
        <StatCard title="Incidents" value={warning + critical} subtitle="AI Investigation" icon={ShieldAlert} />
        <StatCard title="Est. Downtime" value={`${productionSummary.downtime_hrs || 1.8} hrs`} subtitle="Shift loss" icon={Clock} />
      </div>

      {/* Main Grid: Machine Fleet (2/3) + Activity Feed & Active Alerts (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Machine Monitoring Fleet (6 Machines) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  Machine Monitoring Fleet
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">({machines.length} active units)</span>
                </h2>
                
                {/* Simulated / Local Sensor Data Badge */}
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30 flex items-center gap-1">
                  <Database className="w-3 h-3 text-blue-500" />
                  Simulated / Local Sensor Data
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Real-time sensor telemetry: Temp, Vibration, Pressure, Hours & Risk Score</p>
            </div>

            <button
              onClick={() => navigate('/machines')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 shrink-0"
            >
              <span>View Fleet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {machines.map(m => (
              <MachineCard key={m.id} machine={m} onResetSingleMachine={onResetSingleMachine} />
            ))}
          </div>
        </div>

        {/* Right Side Panel: Live Activity Feed & Active Alerts */}
        <div className="space-y-6">
          
          {/* Active Alerts Panel */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                Control Center Alerts
                <span className="px-2 py-0.5 text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 rounded-full">
                  {activeAlerts.length}
                </span>
              </h3>
              <button onClick={() => navigate('/alerts')} className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                View All
              </button>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400">No active maintenance alerts.</div>
              ) : (
                alerts.slice(0, 3).map(alert => (
                  <AlertCard key={alert.id} alert={alert} onResolve={onResolveAlert} />
                ))
              )}
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-3">
            <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <Activity className="w-4 h-4 text-blue-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Live Activity Feed</h3>
            </div>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto text-xs">
              {activityLogs.length === 0 ? (
                <div className="text-slate-400 text-center py-3">No activity logged yet.</div>
              ) : (
                activityLogs.slice(0, 5).map(log => (
                  <div key={log.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-0.5">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-slate-700 dark:text-slate-300">{log.machine_name || 'System'}</span>
                      <span className="font-mono">{log.timestamp ? log.timestamp.split(' ')[1] || log.timestamp : ''}</span>
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-tight text-[11px]">{log.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
