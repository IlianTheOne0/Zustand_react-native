import TPageProps from "../types/TPageProps";

import { View, FlatList } from "react-native";

import OrderItem from "../components/Item";

import { styles } from "../../../utils/Css";

function Whishlist({ items, actions } : TPageProps)
{
	return (
		<View style={styles.shopLayout__page}>
			<FlatList
				data={items}
				keyExtractor={(item) => item.id}
				renderItem=
				{
					({ item }) => 
					(
						<OrderItem key={item.id} item={item} actions={actions}/>
					)
				}
			/>
		</View>
	);
}

export default Whishlist;