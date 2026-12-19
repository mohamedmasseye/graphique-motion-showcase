import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Loader2, ShoppingBag } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'loading' | 'success' | 'failed' | 'pending';

export default function PaymentReturn() {
  const [params] = useSearchParams();
  const orderNumber = params.get('order') ?? '';
  const hasError = params.get('error') === '1';
  const [status, setStatus] = useState<Status>(hasError ? 'failed' : 'loading');
  const [transactionId, setTransactionId] = useState<string | null>(null);

  useEffect(() => {
    if (hasError || !orderNumber) {
      setStatus(hasError ? 'failed' : 'failed');
      return;
    }

    const confirm = async () => {
      try {
        // Wave a redirigé vers success_url → le paiement est validé.
        // Confirmer la commande immédiatement (comme Turquoise).
        const res = await fetch('/api/wave-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderNumber }),
        });
        const data = await res.json();

        if (data.payment_status === 'succeeded' || data.status === 'confirmed') {
          if (data.transaction_id) setTransactionId(data.transaction_id);
          setStatus('success');
          return;
        }

        // Pas encore confirmé par Wave : on ne confirme JAMAIS depuis le navigateur.
        // Le webhook Wave ou un nouveau contrôle serveur confirmera la commande.
        setStatus('pending' as Status);
      } catch {
        setStatus('pending');
      }
    };

    confirm();
  }, [orderNumber, hasError]);

  const config = {
    loading: {
      icon: <Loader2 size={40} className="text-[#007A75] animate-spin" />,
      bg: 'bg-brand-teal/15',
      title: 'Traitement du paiement…',
      message: 'Quelques secondes…',
    },
    success: {
      icon: <CheckCircle size={40} className="text-[#007A75]" />,
      bg: 'bg-brand-teal/15',
      title: 'Paiement réussi !',
      message: 'Votre commande est confirmée. Nous vous contacterons pour la livraison.',
    },
    pending: {
      icon: <Loader2 size={40} className="text-[#007A75]" />,
      bg: 'bg-brand-teal/15',
      title: 'Paiement en cours de vérification',
      message: 'Nous vérifions votre paiement auprès de Wave. Votre commande sera confirmée dès réception ; vous pouvez nous contacter avec votre numéro de commande.',
    },
    failed: {
      icon: <XCircle size={40} className="text-red-400" />,
      bg: 'bg-red-400/15',
      title: 'Paiement non abouti',
      message: 'Le paiement n\'a pas pu être finalisé. Contactez-nous si le montant a été débité.',
    },
  }[status];

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-4">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,178,170,0.04)_0%,transparent_70%)]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md bg-[#FFFFFF] border border-[#17161B]/10 rounded-3xl p-10 text-center"
        style={{ boxShadow: '0 40px 80px rgba(23,22,27,0.15)' }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className={`w-20 h-20 rounded-full ${config.bg} flex items-center justify-center mx-auto mb-6`}
        >
          {config.icon}
        </motion.div>

        <h1 className="text-[#17161B] font-black text-2xl mb-2">{config.title}</h1>

        {orderNumber && (
          <div className="inline-block bg-[#17161B]/[0.06] border border-[#17161B]/10 rounded-xl px-5 py-2 my-3">
            <span className="text-[#007A75] font-mono font-bold tracking-wider">{orderNumber}</span>
          </div>
        )}

        <p className="text-[#55545C] text-sm max-w-xs mx-auto mb-4">{config.message}</p>

        {transactionId && status === 'success' && (
          <div className="bg-[#17161B]/[0.04] border border-[#17161B]/[0.08] rounded-xl px-4 py-3 mb-6 inline-block">
            <p className="text-[#55545C] text-[10px] font-semibold uppercase tracking-widest mb-1">Transaction Wave</p>
            <span className="text-[#33323A] font-mono text-sm select-all">{transactionId}</span>
          </div>
        )}

        {status !== 'loading' && (
          <div className="flex flex-col gap-3">
            <Link
              to="/boutique"
              className="inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal/85 text-[#0A0A0F] font-bold py-3.5 px-6 rounded-xl transition-all text-sm"
            >
              <ShoppingBag size={16} /> Continuer vos achats
            </Link>
            <Link to="/" className="text-[#55545C] text-sm hover:text-[#55545C] transition-colors py-2">
              Retour à l'accueil
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
