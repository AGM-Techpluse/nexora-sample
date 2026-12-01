import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Header, Footer } from './components';
const Home = lazy(() => import('./Home'));
const Catalog = lazy(() => import('./Catalog'));
const ProductPage = lazy(() => import('./Product'));
const Checkout = lazy(() => import('./Checkout'));
const Account = lazy(() => import('./Account'));

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [pathname]);
  return null;
}
function RouteArrival() {
  const { pathname } = useLocation();
  useEffect(() => {
    const target = document.querySelector('main');
    if (!target) return;
    target.classList.remove('route-arrive');
    void target.getBoundingClientRect();
    target.classList.add('route-arrive');
    const timer = window.setTimeout(() => target.classList.remove('route-arrive'), 700);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return null;
}
function LoadingCurtain() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const startedAt = performance.now();
    let readyTimer = 0;
    const maxTimer = window.setTimeout(() => setVisible(false), 8500);
    const finishWhenReady = () => {
      const remaining = Math.max(0, 450 - (performance.now() - startedAt));
      readyTimer = window.setTimeout(() => setVisible(false), remaining);
    };
    if (document.readyState === 'complete') finishWhenReady();
    else window.addEventListener('load', finishWhenReady, { once: true });
    return () => {
      window.removeEventListener('load', finishWhenReady);
      window.clearTimeout(readyTimer);
      window.clearTimeout(maxTimer);
    };
  }, []);
  if (!visible) return null;
  return <div className="loading-curtain" role="status" aria-label="Loading NEXORA"><div className="loader-mark"><span>N</span><i /></div><div className="loader-type"><b>NEXORA<span>.</span></b><small>OBJECTS FOR WHAT’S NEXT</small></div><div className="loader-meter"><i /></div><span className="loader-index">INITIALIZING / 01—02</span></div>;
}
export default function App() {
  return <><LoadingCurtain /><ScrollReset /><RouteArrival /><Suspense fallback={<div className="route-loading"><span className="live-dot" /> OPENING THE COLLECTION</div>}><Routes><Route element={<><Header /><Outlet /><Footer /></>}><Route path="/" element={<Home />} /><Route path="/catalog" element={<Catalog />} /><Route path="/product/:slug" element={<ProductPage />} /><Route path="/account" element={<Account />} /></Route><Route path="/checkout" element={<Checkout />} /><Route path="/order-confirmation" element={<Navigate to="/account" replace />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></Suspense></>;
}
