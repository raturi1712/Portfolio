import {
  FiLayout,
  FiServer,
  FiDatabase,
  FiCloud,
  FiTool,
  FiAward,
  FiBarChart2,
  FiZap,
} from 'react-icons/fi'

const map = {
  layout: FiLayout,
  server: FiServer,
  database: FiDatabase,
  cloud: FiCloud,
  tool: FiTool,
  trophy: FiAward,
  chart: FiBarChart2,
  plug: FiZap,
}

/**
 * Renders a react-icon by string key (see /data/portfolio.js).
 */
export default function Icon({ name, className = '' }) {
  const Cmp = map[name] || FiZap
  return <Cmp className={className} />
}
