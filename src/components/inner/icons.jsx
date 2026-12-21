/* Icon lookup for inner-page data files (data stores names, not components). */
import {
  Activity, ArrowDown, ArrowRight, BadgeCheck, BarChart3, Boxes, Check, Eye, Factory, Flame, Globe, Handshake, IdCard, LayoutDashboard, Map as MapIcon, MapPinned, Megaphone, Monitor, Package, PiggyBank, QrCode, RefreshCw, Route, ScanBarcode, ShieldCheck, Smartphone, Sprout, Store, TrendingUp, Truck, UserPlus, Wallet, Warehouse,
} from 'lucide-react';

const ICONS = {
  Activity, ArrowDown, ArrowRight, BadgeCheck, BarChart3, Boxes, Check, Eye, Factory, Flame, Globe, Handshake, IdCard, LayoutDashboard, Map: MapIcon, MapPinned, Megaphone, Monitor, Package, PiggyBank, QrCode, RefreshCw, Route, ScanBarcode, ShieldCheck, Smartphone, Sprout, Store, TrendingUp, Truck, UserPlus, Wallet, Warehouse,
};

export function Icon({ name, size = 28, ...rest }) {
  const C = ICONS[name];
  if (!C) { if (import.meta.env.DEV) console.warn(`Icon "${name}" missing from components/inner/icons.js`); return null; }
  return <C size={size} strokeWidth={1.8} aria-hidden="true" {...rest} />;
}
