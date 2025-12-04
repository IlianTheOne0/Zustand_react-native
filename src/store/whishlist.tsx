import { create } from 'zustand';

type OrderItem = { id: string; name: string; price: number; image: string };

type WhishlistState =
{
	orders: Array<OrderItem>;
	lastLikedItem: OrderItem | null;
	isRemoveAction: boolean;
	wishlistVisible: boolean;

	openWishlist: () => void;
	closeWishlist: () => void;

	isItemLiked: (itemId: string) => boolean;
	manageOrder: (orderItem: OrderItem, isRemoveAction: boolean) => void;
}

const useWhishlist = create<WhishlistState>
(
	(set, get) =>
	(
		{
			orders: [],
			lastLikedItem: null,
			isRemoveAction: false,
			wishlistVisible: false,

			openWishlist: () => set({ wishlistVisible: true }),
			closeWishlist: () => set({ wishlistVisible: false }),

			isItemLiked: (itemId) => { return get().orders.some(order => order.id === itemId); },
			manageOrder: (orderItem, isRemoveAction) =>
			{
				const orders = get().orders;
				const itemIndex = orders.findIndex(order => order.id === orderItem.id);

				if (itemIndex >= 0) { orders.splice(itemIndex, 1); isRemoveAction = true; }
				else { orders.push(orderItem); }
			}
		}
	)
)

export default useWhishlist;