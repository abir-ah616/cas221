import React from 'react';
import { useModerators } from '../../hooks/useModerators';
import { useTheme } from '../../contexts/ThemeContext';

interface AdminAuditLogsProps {
  showMessage: (type: 'success' | 'error', text: string) => void;
}

export default function AdminAuditLogs({ showMessage }: AdminAuditLogsProps) {
  const { theme } = useTheme();
  const { auditLogs } = useModerators();

  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>
        Audit Logs
      </h2>

      <div className="space-y-3">
        {auditLogs.map((log) => (
          <div
            key={log.id}
            className={`p-4 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-dark-700 border-dark-600' 
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-1 text-xs rounded ${
                    log.user_type === 'admin'
                      ? 'bg-primary-500/20 text-primary-400'
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {log.user_type}
                  </span>
                  <span className={`text-sm font-medium ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {log.user_email}
                  </span>
                </div>
                
                <p className={`text-sm mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="font-medium">{log.action}</span> on {log.resource_type}
                  {log.resource_id && ` (ID: ${log.resource_id.slice(0, 8)}...)`}
                </p>
                
                <p className={`text-xs ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  {new Date(log.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}