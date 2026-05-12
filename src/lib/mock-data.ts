export const activeIncidents = [
  {
    id: "INC-2024-001",
    title: "K8s Pod CrashLoopBackOff",
    severity: "CRITICAL",
    status: "ANALYZING",
    detectedAt: "2 mins ago",
    category: "Kubernetes",
    aiConfidence: 94,
  },
  {
    id: "INC-2024-002",
    title: "API Gateway Timeout (504)",
    severity: "HIGH",
    status: "FIXING",
    detectedAt: "12 mins ago",
    category: "API Gateway",
    aiConfidence: 88,
  },
  {
    id: "INC-2024-003",
    title: "Database Connection Latency Spike",
    severity: "MEDIUM",
    status: "MONITORING",
    detectedAt: "45 mins ago",
    category: "Database",
    aiConfidence: 76,
  },
];

export const systemMetrics = {
  healthScore: 82,
  aiConfidenceScore: 91,
  totalResolved: 1248,
  uptime: "99.98%",
  cloudCost: "$12,450",
};

export const agentActivities = [
  {
    agent: "Monitoring Agent",
    action: "Detected anomaly in us-east-1 pod scaling",
    time: "2 mins ago",
    status: "completed",
  },
  {
    agent: "Root Cause Agent",
    action: "Analyzing K8s event logs for INC-2024-001",
    time: "1 min ago",
    status: "in-progress",
  },
  {
    agent: "Fix Agent",
    action: "Generated recovery script for API timeout",
    time: "12 mins ago",
    status: "completed",
  },
];

export const sampleLogs = [
  {
    id: 1,
    timestamp: "2024-05-20T10:00:01Z",
    level: "ERROR",
    service: "auth-service",
    message: "Connection timeout to redis://cluster-0.cache:6379",
  },
  {
    id: 2,
    timestamp: "2024-05-20T10:00:02Z",
    level: "INFO",
    service: "api-gateway",
    message: "Inbound request: POST /v1/auth/login",
  },
  {
    id: 3,
    timestamp: "2024-05-20T10:00:03Z",
    level: "WARN",
    service: "payment-worker",
    message: "Retry attempt 2 for transaction #tx_9921",
  },
  {
    id: 4,
    timestamp: "2024-05-20T10:00:04Z",
    level: "ERROR",
    service: "checkout-api",
    message: "Uncaught Exception: null pointer reference at line 122",
  },
  {
    id: 5,
    timestamp: "2024-05-20T10:00:05Z",
    level: "INFO",
    service: "monitoring",
    message: "System health check passed",
  },
];

export const chartData = [
  { time: "00:00", anomalies: 2, load: 45 },
  { time: "04:00", anomalies: 1, load: 30 },
  { time: "08:00", anomalies: 5, load: 85 },
  { time: "12:00", anomalies: 3, load: 70 },
  { time: "16:00", anomalies: 8, load: 95 },
  { time: "20:00", anomalies: 4, load: 60 },
  { time: "23:59", anomalies: 2, load: 50 },
];
