import React, { useState } from 'react';
import { CustomerOrder, ItemId } from '../types/farm';
import { ITEMS } from '../data/farmData';
import { ItemIcon } from './FarmIcons';
import { RefreshCw, ShoppingBag, Users, X } from 'lucide-react';

interface MarketModalProps {
  isOpen: boolean;
  inventory: Record<ItemId, number>;
  orders: CustomerOrder[];
  onClose: () => void;
  onSellItem: (itemId: ItemId, qty: number) => void;
  onCompleteOrder: (orderId: string) => void;
  onRefreshOrder: (orderId: string) => void;
}

export const MarketModal: React.FC<MarketModalProps> = ({
  isOpen,
  inventory,
  orders,
  onClose,
  onSellItem,
  onCompleteOrder,
  onRefreshOrder,
}) => {
  const [tab, setTab] = useState<'sell' | 'orders'>('sell');
  const [quantities, setQuantities] = useState<Partial<Record<ItemId, number>>>({});

  if (!isOpen) return null;

  const ownedItems = (Object.keys(ITEMS) as ItemId[]).filter(
    (id) => (inventory[id] ?? 0) > 0
  );

  const getQty = (id: ItemId, max: number) => {
    const val = quantities[id] ?? 1;
    return Math.min(Math.max(1, val), max);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Фермерский рынок"
    >
      <div className="w-full sm:max-w-2xl max-h-[88vh] bg-[#fffaf0] border border-[#dfd0b4] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#eadcc4]">
          <div>
            <h2 className="font-display text-xl font-bold text-stone-900">
              Фермерский рынок
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Прямая продажа урожая и необязательные заказы соседей
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/60 cursor-pointer"
            aria-label="Закрыть рынок"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('sell')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer ${
              tab === 'sell'
                ? 'bg-emerald-700 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Прилавок ({ownedItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer ${
              tab === 'orders'
                ? 'bg-amber-600 text-white'
                : 'bg-[#f3ead8] text-stone-700 hover:bg-[#eadcc4]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Заказы соседей ({orders.length})</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto cozy-scroll space-y-3 flex-1">
          {tab === 'sell' && (
            <>
              {ownedItems.length === 0 ? (
                <div className="py-10 text-center text-stone-600">
                  <p className="font-bold text-base text-stone-800 mb-1">
                    Амбар пока пуст
                  </p>
                  <p className="text-sm">
                    Соберите урожай с грядок, яйца, молоко или приготовьте угощения на кухне!
                  </p>
                </div>
              ) : (
                ownedItems.map((id) => {
                  const def = ITEMS[id];
                  const count = inventory[id] ?? 0;
                  const qty = getQty(id, count);
                  const total = qty * def.sellPrice;

                  return (
                    <div
                      key={id}
                      className="bg-white border border-[#e7dac2] rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-[180px]">
                        <div className="w-11 h-11 rounded-xl bg-[#faf3e5] flex items-center justify-center shrink-0">
                          <ItemIcon id={id} className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-stone-900">
                            {def.name}
                          </div>
                          <div className="text-xs text-stone-500 tabular-nums">
                            В наличии: {count} шт. · {def.sellPrice}💰 / шт.
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-auto">
                        <div className="flex items-center bg-[#f6efe2] rounded-xl border border-[#e5d5b7]">
                          <button
                            type="button"
                            onClick={() =>
                              setQuantities((prev) => ({
                                ...prev,
                                [id]: Math.max(1, qty - 1),
                              }))
                            }
                            className="min-h-[40px] w-9 font-bold text-stone-800 hover:bg-amber-100 rounded-l-xl cursor-pointer"
                            aria-label="Уменьшить количество"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-sm font-bold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setQuantities((prev) => ({
                                ...prev,
                                [id]: Math.min(count, qty + 1),
                              }))
                            }
                            className="min-h-[40px] w-9 font-bold text-stone-800 hover:bg-amber-100 rounded-r-xl cursor-pointer"
                            aria-label="Увеличить количество"
                          >
                            +
                          </button>
                        </div>

                        {count > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setQuantities((prev) => ({ ...prev, [id]: count }))
                            }
                            className="min-h-[40px] px-2.5 text-xs font-bold text-stone-700 bg-[#f6efe2] hover:bg-amber-100 rounded-xl border border-[#e5d5b7] cursor-pointer"
                          >
                            Всё
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            onSellItem(id, qty);
                            setQuantities((prev) => ({ ...prev, [id]: 1 }));
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold tabular-nums transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Продать +{total}💰
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </>
          )}

          {tab === 'orders' && (
            <div className="space-y-3">
              <p className="text-xs text-stone-600">
                Заказы приносят больше монет, опыт и доски для стройки. Если заказ не подходит — просто обновите его без всяких штрафов!
              </p>
              {orders.map((order) => {
                const entries = Object.entries(order.items) as [ItemId, number][];
                const canFulfill = entries.every(
                  ([itemId, needed]) => (inventory[itemId] ?? 0) >= needed
                );

                return (
                  <div
                    key={order.id}
                    className="bg-white border border-[#e7dac2] rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-stone-900">
                          {order.neighborName}
                        </div>
                        <p className="text-xs text-stone-600 italic mt-0.5">
                          «{order.greeting}»
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRefreshOrder(order.id)}
                        className="min-h-[38px] px-2.5 py-1 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-100 flex items-center gap-1 cursor-pointer shrink-0"
                        title="Попросить другой заказ"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Другой</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {entries.map(([itemId, needed]) => {
                        const have = inventory[itemId] ?? 0;
                        const enough = have >= needed;
                        return (
                          <div
                            key={itemId}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold tabular-nums ${
                              enough
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                : 'bg-stone-50 border-stone-200 text-stone-700'
                            }`}
                          >
                            <ItemIcon id={itemId} className="w-5 h-5" />
                            <span>{ITEMS[itemId].name}:</span>
                            <span>
                              {have}/{needed}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-100">
                      <div className="text-xs font-bold text-stone-700 tabular-nums">
                        Награда: {order.coinReward}💰 · {order.xpReward} XP · {order.woodReward}🪵
                      </div>
                      <button
                        type="button"
                        disabled={!canFulfill}
                        onClick={() => onCompleteOrder(order.id)}
                        className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                          canFulfill
                            ? 'bg-amber-600 hover:bg-amber-700 text-white'
                            : 'bg-stone-200 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Отдать заказ
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
