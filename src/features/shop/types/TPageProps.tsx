import { TOrderItemProps } from "./TOrderItem";

type TPageProps =
{
	items: Array<TOrderItemProps["item"]>;
	actions: TOrderItemProps["actions"];
}

export default TPageProps;