import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { WHATSAPP_PHONE } from '../data/products';

interface QuoteCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const QuoteCartDrawer: React.FC<QuoteCartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  // Generate WhatsApp multi-item message
  const generateWhatsAppMessage = () => {
    if (cartItems.length === 0) return '';
    
    let message = `*SOLICITAÇÃO DE ORÇAMENTO DA OBRA*\n`;
    message += `*Atacadão da Construção*\n\n`;
    message += `Olá! Montei minha lista de materiais no site e gostaria de um orçamento :\n\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.product.name}*\n`;
      message += `   • Quantidade: ${item.quantity} ${item.product.unit}\n`;
      message += `   • Categoria: ${item.product.categoryName}\n\n`;
    });

    message += `Aguardo retorno com preços, obrigado(a)!`;

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  };

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-gray-200">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-gray-100 bg-[#efefff]/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#3947df] text-white flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-syne font-bold text-base text-[#1a1a1a]">
                Lista de Orçamento ({totalItemCount})
              </h3>
              <p className="text-xs text-gray-500">
                Monte sua cotação e envie direto ao consultor
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
            aria-label="Fechar lista"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="font-syne font-bold text-base text-gray-700">Sua lista está vazia</p>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Navegue pelo catálogo e clique em "+ Lista" nos produtos que deseja cotar juntos.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b border-gray-100">
                <span>Produtos selecionados para cotação:</span>
                <button
                  onClick={onClearCart}
                  className="text-red-500 hover:underline font-semibold"
                >
                  Esvaziar Lista
                </button>
              </div>

              {cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-3.5 rounded-xl border border-gray-200/80 bg-gray-50 flex items-center gap-3 group hover:border-[#3947df]/30 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover bg-white shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-[#3947df] uppercase tracking-wider block">
                      {product.categoryName}
                    </span>
                    <h4 className="font-bold text-xs text-[#1a1a1a] truncate">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Unidade: {product.unit}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="p-1 text-gray-600 hover:bg-gray-100"
                          aria-label="Diminuir"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#1a1a1a]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="p-1 text-gray-600 hover:bg-gray-100"
                          aria-label="Aumentar"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                        title="Remover produto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-gray-50 space-y-3">
            <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Cotação direta sem intermediários para Goiânia e região.</span>
            </div>

            <a
              href={generateWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#3947df] hover:bg-[#2833a6] text-white font-bold py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm transition-all min-h-[48px]"
            >
              <img
                src="https://lh3.googleusercontent.com/d/1ijCQe4QZbHZjC7jx4HlPObKUK5PAKU_o"
                alt="Logo Atacadão"
                className="w-5 h-5 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span className="whitespace-nowrap">Enviar Lista via WhatsApp ({totalItemCount} itens)</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}

      </div>
    </div>
  );
};
