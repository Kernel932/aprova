import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, Lock, Tag } from 'lucide-react';
import { ProductItem } from '@/src/data/catalog.ts';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [orderId, setOrderId] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, entry) => {
    const unit = paymentMethod === 'pix' ? entry.product.pricePix : entry.product.priceCard;
    return acc + unit * entry.quantity;
  }, 0);

  const discountAmount = appliedCoupon === 'APROVA10' ? subtotal * 0.1 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = couponInput.trim().toUpperCase();
    if (normalized === 'APROVA10') {
      setAppliedCoupon('APROVA10');
      setCouponError('');
    } else {
      setAppliedCoupon(null);
      setCouponError('Cupom inválido. Experimente APROVA10 para 10% de desconto.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (customerName.trim().length < 3) {
      setFormError('Informe seu nome completo para emissão do acesso.');
      return;
    }
    if (!emailRegex.test(customerEmail.trim())) {
      setFormError('Informe um e-mail válido para receber as apostilas e login.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      setFormError('Informe um WhatsApp com DDD válido.');
      return;
    }

    setFormError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderId(`APR-2026-${randomCode}`);
    setConfirmedTotal(finalTotal);
    setStep('success');
    onClearCart();
  };

  const resetAndClose = () => {
    if (step === 'success') {
      setStep('cart');
      setCustomerName('');
      setCustomerEmail('');
      setCustomerPhone('');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B1C33]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de materiais APROVA"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#D9D3CC] text-[#2B1C33] h-full flex flex-col shadow-2xl border-l border-[#2B1C33]/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2B1C33]/15 flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold uppercase text-[#2B1C33]">
            {step === 'cart'
              ? 'Sua Sacola'
              : step === 'checkout'
              ? 'Finalizar Matrícula'
              : 'Pedido Confirmado'}
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Fechar sacola"
            className="p-2 text-[#2B1C33]/70 hover:text-[#2B1C33] hover:bg-[#2B1C33]/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'success' ? (
            <div className="py-6 space-y-5">
              <div className="flex items-center gap-3 text-[#2B1C33]">
                <CheckCircle2 className="w-8 h-8 text-[#2B1C33] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono font-semibold">Pedido #{orderId}</p>
                  <h3 className="font-display text-xl font-bold uppercase text-[#2B1C33]">
                    Acesso liberado com sucesso
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#2B1C33]/80 leading-relaxed">
                Enviamos o link de acesso à Área do Aluno APROVA e os arquivos PDF das suas
                apostilas para <strong className="text-[#2B1C33]">{customerEmail}</strong>.
              </p>

              <div className="bg-[#2B1C33] text-[#D9D3CC] rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#D9D3CC]/75">Titular</span>
                  <span className="font-semibold text-[#D9D3CC]">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D9D3CC]/75">Pagamento</span>
                  <span className="font-semibold text-[#D9D3CC]">
                    {paymentMethod === 'pix' ? 'Pix Instantâneo' : 'Cartão de Crédito'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#D9D3CC]/15">
                  <span className="font-bold text-[#D9D3CC]">Total pago</span>
                  <span className="font-display font-bold text-[#FF8C12] tabular-nums">
                    {formatBRL(confirmedTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-xl transition-colors cursor-pointer"
              >
                Voltar ao catálogo
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl font-bold uppercase text-[#2B1C33] mb-2">
                Sua sacola está vazia
              </p>
              <p className="text-sm text-[#2B1C33]/75 mb-6">
                Adicione apostilas, combos ou videoaulas do catálogo para iniciar sua preparação.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-lg transition-colors cursor-pointer"
              >
                Explorar materiais
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-6">
              <ul className="divide-y divide-[#2B1C33]/15">
                {items.map(({ product, quantity }) => {
                  const unitPrice =
                    paymentMethod === 'pix' ? product.pricePix : product.priceCard;
                  return (
                    <li key={product.id} className="py-4 first:pt-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#2B1C33]/70 font-bold uppercase tracking-wider">
                            {product.categoryLabel}
                          </p>
                          <h3 className="font-display text-base font-bold text-[#2B1C33]">
                            {product.title}
                          </h3>
                          <p className="text-xs text-[#2B1C33]/65 mt-0.5">
                            {product.formatSummary}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remover ${product.title}`}
                          className="p-1.5 text-[#2B1C33]/55 hover:text-[#2B1C33] rounded transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#2B1C33]/25 bg-[#D9D3CC] rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Diminuir quantidade"
                            className="p-1.5 text-[#2B1C33]/75 hover:text-[#2B1C33] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-mono font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Aumentar quantidade"
                            className="p-1.5 text-[#2B1C33]/75 hover:text-[#2B1C33] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-display text-base font-bold text-[#2B1C33] tabular-nums">
                          {formatBRL(unitPrice * quantity)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Payment Method */}
              <div className="pt-4 border-t border-[#2B1C33]/15">
                <p className="text-xs font-semibold text-[#2B1C33] mb-2">
                  Forma de pagamento
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`py-2.5 px-3 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                      paymentMethod === 'pix'
                        ? 'bg-[#2B1C33] text-[#FF8C12] border-[#2B1C33]'
                        : 'bg-[#D9D3CC] text-[#2B1C33] border-[#2B1C33]/25'
                    }`}
                  >
                    Pix (Mais barato)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#2B1C33] text-[#FF8C12] border-[#2B1C33]'
                        : 'bg-[#D9D3CC] text-[#2B1C33] border-[#2B1C33]/25'
                    }`}
                  >
                    Cartão até 12x
                  </button>
                </div>
              </div>

              {/* Coupon */}
              <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                <label
                  htmlFor="coupon-code"
                  className="text-xs font-semibold text-[#2B1C33] flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5 text-[#2B1C33]" aria-hidden="true" />
                  <span>Cupom de desconto</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-code"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Ex: APROVA10"
                    className="flex-1 px-3 py-2 text-sm bg-[#D9D3CC] border border-[#2B1C33]/25 rounded-lg text-[#2B1C33] placeholder:text-[#2B1C33]/50 focus:outline-none focus:border-[#FF8C12]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-[#D9D3CC] bg-[#2B1C33] hover:bg-[#2B1C33]/90 rounded-lg transition-colors cursor-pointer"
                  >
                    Aplicar
                  </button>
                </div>
                {appliedCoupon && (
                  <p className="text-xs font-semibold text-[#2B1C33]">
                    Cupom {appliedCoupon} ativo (-10% aplicado).
                  </p>
                )}
                {couponError && <p className="text-xs text-[#2B1C33] font-medium">{couponError}</p>}
              </form>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <p className="text-xs text-[#2B1C33]/80 leading-relaxed">
                Preencha seus dados para receber imediatamente o acesso às videoaulas, trilhas gamificadas e o download das apostilas.
              </p>

              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#2B1C33] mb-1">
                  Nome completo
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Como deve constar no certificado"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#D9D3CC] border border-[#2B1C33]/25 rounded-lg text-[#2B1C33] placeholder:text-[#2B1C33]/50 focus:outline-none focus:border-[#FF8C12]"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-semibold text-[#2B1C33] mb-1">
                  E-mail para recebimento do acesso
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#D9D3CC] border border-[#2B1C33]/25 rounded-lg text-[#2B1C33] placeholder:text-[#2B1C33]/50 focus:outline-none focus:border-[#FF8C12]"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#2B1C33] mb-1">
                  WhatsApp (com DDD)
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#D9D3CC] border border-[#2B1C33]/25 rounded-lg text-[#2B1C33] placeholder:text-[#2B1C33]/50 focus:outline-none focus:border-[#FF8C12]"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#D9D3CC] bg-[#2B1C33] rounded-lg p-3">
                  {formError}
                </p>
              )}

              <button
                type="button"
                onClick={() => setStep('cart')}
                className="text-xs font-semibold text-[#2B1C33] underline underline-offset-2 cursor-pointer"
              >
                ← Voltar para revisar itens
              </button>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== 'success' && (
          <div className="p-6 border-t border-[#2B1C33]/20 bg-[#2B1C33] text-[#D9D3CC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#D9D3CC]/80">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBRL(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#FF8C12] font-medium">
                  <span>Desconto (APROVA10)</span>
                  <span className="tabular-nums">-{formatBRL(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#D9D3CC] pt-2 border-t border-[#D9D3CC]/15">
                <span>Total</span>
                <span className="font-display text-[#FF8C12] tabular-nums">{formatBRL(finalTotal)}</span>
              </div>
              {paymentMethod === 'card' && (
                <p className="text-xs text-[#D9D3CC]/70 text-right tabular-nums">
                  ou em até 12x de {formatBRL(finalTotal / 12)}
                </p>
              )}
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-xl transition-colors cursor-pointer"
              >
                Continuar para matrícula
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-[#2B1C33] bg-[#FF8C12] hover:bg-[#FF8C12]/90 rounded-xl transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Confirmar e Liberar Acesso</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
