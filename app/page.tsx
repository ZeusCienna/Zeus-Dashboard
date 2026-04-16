'use client'

import { useState, useEffect } from 'react'

interface Project {
  id: string
  name: string
  status: 'active' | 'completed' | 'paused'
  description: string
  lastUpdated: string
}

interface SystemStatus {
  gateway: string
  telegram: string
  models: string[]
  uptime: string
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Zeus Dashboard',
      status: 'active',
      description: 'Control center for monitoring Zeus and managing projects',
      lastUpdated: '2026-04-16'
    },
    {
      id: '2',
      name: 'Telegram Integration',
      status: 'completed',
      description: 'Connected Zeus to Telegram for mobile access',
      lastUpdated: '2026-04-16'
    }
  ])

  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    gateway: 'online',
    telegram: 'connected',
    models: ['gemma4:e2b', 'gemma4:e4b', 'kimi-k2.5:cloud'],
    uptime: '3 hours'
  })

  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'system'>('overview')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#00ff88'
      case 'completed': return '#00aaff'
      case 'paused': return '#ffaa00'
      case 'online': return '#00ff88'
      case 'connected': return '#00ff88'
      default: return '#888'
    }
  }

  return (
    <div style={{ minHeight: '100vh', padding: '20px' }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '15px',
        marginBottom: '30px',
        padding: '20px',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        borderRadius: '12px',
        border: '1px solid #333'
      }}>
        <div style={{ 
          fontSize: '40px', 
          background: 'linear-gradient(135deg, #ffd700 0%, #ffaa00 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))'
        }}>
          ⚡
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 700 }}>Zeus Dashboard</h1>
          <p style={{ margin: '5px 0 0 0', color: '#888', fontSize: '14px' }}>
            AI Assistant Control Center
          </p>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px',
            padding: '8px 16px',
            background: 'rgba(0, 255, 136, 0.1)',
            borderRadius: '20px',
            border: '1px solid rgba(0, 255, 136, 0.3)'
          }}>
            <span style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#00ff88',
              boxShadow: '0 0 10px #00ff88'
            }} />
            <span style={{ color: '#00ff88', fontSize: '12px', fontWeight: 600 }}>ONLINE</span>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '30px',
        padding: '5px',
        background: '#1a1a2e',
        borderRadius: '10px',
        width: 'fit-content'
      }}>
        {(['overview', 'projects', 'system'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              background: activeTab === tab ? '#00aaff' : 'transparent',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'all 0.2s'
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Content */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gap: '20px' }}>
          {/* Quick Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px' 
          }}>
            <StatCard 
              title="Active Projects" 
              value={projects.filter(p => p.status === 'active').length.toString()} 
              color="#00ff88" 
            />
            <StatCard 
              title="Completed" 
              value={projects.filter(p => p.status === 'completed').length.toString()} 
              color="#00aaff" 
            />
            <StatCard 
              title="Models Available" 
              value={systemStatus.models.length.toString()} 
              color="#ff00ff" 
            />
            <StatCard 
              title="Uptime" 
              value={systemStatus.uptime} 
              color="#ffaa00" 
            />
          </div>

          {/* Recent Activity */}
          <div style={{ 
            padding: '20px', 
            background: '#1a1a2e', 
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <h2 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>Recent Projects</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {projects.map(project => (
                <div key={project.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '15px',
                  padding: '15px',
                  background: '#0f0f1a',
                  borderRadius: '8px',
                  border: '1px solid #222'
                }}>
                  <span style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%', 
                    background: getStatusColor(project.status),
                    boxShadow: `0 0 8px ${getStatusColor(project.status)}`
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{project.name}</div>
                    <div style={{ fontSize: '13px', color: '#888' }}>{project.description}</div>
                  </div>
                  <span style={{ 
                    padding: '4px 12px', 
                    borderRadius: '12px', 
                    background: `${getStatusColor(project.status)}20`,
                    color: getStatusColor(project.status),
                    fontSize: '12px',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {project.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'projects' && (
        <div style={{ 
          padding: '20px', 
          background: '#1a1a2e', 
          borderRadius: '12px',
          border: '1px solid #333'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ margin: 0 }}>All Projects</h2>
            <button style={{
              padding: '10px 20px',
              background: '#00aaff',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer'
            }}>
              + New Project
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {projects.map(project => (
              <div key={project.id} style={{ 
                padding: '20px',
                background: '#0f0f1a',
                borderRadius: '10px',
                border: '1px solid #222'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                  <h3 style={{ margin: 0 }}>{project.name}</h3>
                  <span style={{ 
                    padding: '4px 12px', 
                    borderRadius: '12px', 
                    background: `${getStatusColor(project.status)}20`,
                    color: getStatusColor(project.status),
                    fontSize: '12px',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {project.status}
                  </span>
                </div>
                <p style={{ margin: '0 0 10px 0', color: '#aaa', fontSize: '14px' }}>
                  {project.description}
                </p>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  Last updated: {project.lastUpdated}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'system' && (
        <div style={{ display: 'grid', gap: '20px' }}>
          <div style={{ 
            padding: '20px', 
            background: '#1a1a2e', 
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <h2 style={{ margin: '0 0 20px 0' }}>System Status</h2>
            <div style={{ display: 'grid', gap: '15px' }}>
              <StatusRow label="Gateway" value={systemStatus.gateway} status={systemStatus.gateway} />
              <StatusRow label="Telegram" value={systemStatus.telegram} status={systemStatus.telegram} />
              <StatusRow label="Uptime" value={systemStatus.uptime} status="info" />
            </div>
          </div>

          <div style={{ 
            padding: '20px', 
            background: '#1a1a2e', 
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <h2 style={{ margin: '0 0 20px 0' }}>Available Models</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {systemStatus.models.map(model => (
                <span key={model} style={{
                  padding: '8px 16px',
                  background: '#0f0f1a',
                  borderRadius: '8px',
                  border: '1px solid #333',
                  fontSize: '14px',
                  fontFamily: 'monospace'
                }}>
                  {model}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{ 
        marginTop: '40px', 
        padding: '20px', 
        textAlign: 'center',
        color: '#666',
        fontSize: '12px',
        borderTop: '1px solid #333'
      }}>
        Zeus Dashboard v1.0 • Powered by Next.js • Deployed on Vercel
      </footer>
    </div>
  )
}

function StatCard({ title, value, color }: { title: string, value: string, color: string }) {
  return (
    <div style={{
      padding: '20px',
      background: '#1a1a2e',
      borderRadius: '12px',
      border: '1px solid #333',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: color,
        boxShadow: `0 0 10px ${color}`
      }} />
      <div style={{ fontSize: '14px', color: '#888', marginBottom: '10px' }}>{title}</div>
      <div style={{ fontSize: '32px', fontWeight: 700, color }}>{value}</div>
    </div>
  )
}

function StatusRow({ label, value, status }: { label: string, value: string, status: string }) {
  const getColor = (s: string) => {
    if (s === 'online' || s === 'connected') return '#00ff88'
    if (s === 'offline' || s === 'disconnected') return '#ff4444'
    return '#00aaff'
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      background: '#0f0f1a',
      borderRadius: '8px'
    }}>
      <span style={{ color: '#aaa' }}>{label}</span>
      <span style={{ 
        color: getColor(status),
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span style={{ 
          width: '8px', 
          height: '8px', 
          borderRadius: '50%', 
          background: getColor(status),
          boxShadow: `0 0 8px ${getColor(status)}`
        }} />
        {value}
      </span>
    </div>
  )
}
