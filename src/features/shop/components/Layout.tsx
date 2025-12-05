import { useState } from "react";

import useCart from "../store/cart.store";
import useWhishlist from "../store/whishlist.store";

import { View } from "react-native";

import Footer from "./Footer";
import Menu from "../pages/Menu";
import Cart from "../pages/Cart";
import Whishlist from "../pages/Whishlist";

import "../assets/styles/TriggerStyles";
import { styles } from "../../../utils/Css";

function Layout()
{
	const tabs = require("../assets/data/tabs.json").tabs;
	const items = require("../assets/data/items.json").items;
	
	const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

	const isItemInCart = useCart((state) => state.isItemInList);
	const manageCart = useCart((state) => state.manageOrder);

	const isItemInWhishlist = useWhishlist((state) => state.isItemInList);
	const manageWhishlist = useWhishlist((state) => state.manageOrder);

	const cartOrders = useCart((state) => state.orders); 
	const wishlistOrders = useWhishlist((state) => state.orders);

	const renderActiveTab = () =>
	{
		switch (activeTab)
		{
			case "menu": { return <Menu items={items} actions={{ isInCart: isItemInCart, manageCart: manageCart, isInWishlist: isItemInWhishlist, manageWishlist: manageWhishlist }}/>; }
			case "cart": { return <Cart items={cartOrders} actions={{ isInCart: isItemInCart, manageCart: manageCart, isInWishlist: isItemInWhishlist, manageWishlist: manageWhishlist }}/>; }
			case "whishlist": { return <Whishlist items={wishlistOrders} actions={{ isInCart: isItemInCart, manageCart: manageCart, isInWishlist: isItemInWhishlist, manageWishlist: manageWhishlist }}/>; }
			default: { return null; }
		}
	}

	return (
		<View style={styles.shopLayout__container}>
			{renderActiveTab()}
			<Footer activeTab={activeTab} setActiveTab={setActiveTab}/>
		</View>
	);
}

export default Layout;