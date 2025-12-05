type TOrderItem = { id: string; name: string; price: number; image: string };

type TOrderItemActions =
{
	isInCart: (itemId: string) => boolean;
	manageCart: (orderItem: TOrderItem, isRemoveAction: boolean) => void;
	isInWishlist: (itemId: string) => boolean;
	manageWishlist: (orderItem: TOrderItem, isRemoveAction: boolean) => void;
};

type TOrderItemProps =
{
	item: TOrderItem;
	actions: TOrderItemActions;
}

export { TOrderItem, TOrderItemActions, TOrderItemProps };