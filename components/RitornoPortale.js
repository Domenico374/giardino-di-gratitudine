import { useEffect, useState } from 'react';

// Pulsante «↩ il percorso»: compare solo a chi arriva dal Portale (il-portale.vercel.app/?da=portale).
export default function RitornoPortale() {
  const [visibile, setVisibile] = useState(false);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      if (q.get('da') === 'portale') {
        sessionStorage.setItem('dalPortale', '1');
        q.delete('da');
        const resto = q.toString();
        window.history.replaceState(window.history.state, '', window.location.pathname + (resto ? '?' + resto : '') + window.location.hash);
      }
      setVisibile(sessionStorage.getItem('dalPortale') === '1');
    } catch (e) {
      setVisibile(false);
    }
  }, []);

  if (!visibile) return null;
  return (
    <a
      href="https://il-portale.vercel.app/?da=gratitudine"
      aria-label="Torna al percorso del Portale"
      style={{
        position: 'fixed', top: 'max(12px, env(safe-area-inset-top))', right: 12, zIndex: 9999,
        font: '15px Georgia, serif', color: '#3a2e22', background: 'rgba(255,250,240,.86)',
        WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)', padding: '7px 14px',
        borderRadius: 999, textDecoration: 'none', boxShadow: '0 2px 10px rgba(0,0,0,.18)'
      }}
    >
      ↩ il percorso
    </a>
  );
}
