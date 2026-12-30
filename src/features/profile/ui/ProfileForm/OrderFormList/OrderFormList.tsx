'use client';

import { useState, type ReactNode } from 'react';

import arrivedOrders from '@/data/MyOrders_json/ArrivedOrderDelivery.json';
import canceledOrders from '@/data/MyOrders_json/CanceledDelivery.json';
import deliveryOrders from '@/data/MyOrders_json/MyOrderDelivery.json';
import Arrived from '@/features/profile/ui/ProfileForm/OrderFormList/components/arrived/Arrived';
import Canceled from '@/features/profile/ui/ProfileForm/OrderFormList/components/canceled/Canceled';
import Delivery from '@/features/profile/ui/ProfileForm/OrderFormList/components/delivery/Delivery';
import SideNav from '@/features/profile/ui/ProfileForm/SideNav/SideNav';
import { useTranslation } from '@/i18n/useTranslation';

const ORDER_SECTIONS = ['delivery', 'arrived', 'canceled'] as const;

type OrderSection = (typeof ORDER_SECTIONS)[number];

const SECTION_CONTENT: Record<OrderSection, ReactNode> = {
  delivery: <Delivery />,
  arrived: <Arrived />,
  canceled: <Canceled />,
};

const OrderFormList = () => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<OrderSection>('delivery');

  const counts: Record<OrderSection, number> = {
    delivery: deliveryOrders.length,
    arrived: arrivedOrders.length,
    canceled: canceledOrders.length,
  };

  const items = ORDER_SECTIONS.map((id) => ({
    id,
    label: t.orderFormList[id],
    count: counts[id],
  }));

  return (
    <div className="mt-11 flex min-h-[50vh] flex-col gap-8 lg:flex-row lg:gap-0">
      <SideNav
        label={t.account.myOrders}
        items={items}
        activeId={activeSection}
        onSelect={setActiveSection}
      />
      <div className="min-w-0 flex-1">{SECTION_CONTENT[activeSection]}</div>
    </div>
  );
};

export default OrderFormList;
