import { StateCreator } from 'zustand';

import TOrderItem from "../types/TOrderItem";

interface DefaultState
{
    orders: Array<TOrderItem>;

    isItemInList: (itemId: string) => boolean;
    manageOrder: (orderItem: TOrderItem, isRemoveAction: boolean) => void;
}

const defaultStore: StateCreator<DefaultState> = (set, get) =>
(
	{
		orders: [],

		isItemInList: (itemId) => { const orders = get().orders; return orders.some(order => order.id === itemId); },
		manageOrder: (orderItem, isRemoveAction) =>
		{
			const orders = get().orders;
			const itemIndex = orders.findIndex(order => order.id === orderItem.id);

			if (itemIndex < 0 && isRemoveAction) { return; }

			if (isRemoveAction) { set({ orders: orders.filter(order => order.id !== orderItem.id) }); }
			else { set({ orders: [...orders, orderItem] }); }
		}
	}
);

export { DefaultState, defaultStore };