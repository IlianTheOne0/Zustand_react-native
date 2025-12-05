import { TOrderItemProps } from "../types/TOrderItem";

import { useState } from "react";

import { View, Text, Image, TouchableOpacity } from "react-native";

import { styles } from "../../../utils/Css";

function OrderItem({ item, actions } : TOrderItemProps)
{
	const [isInCart, setIsInCart] = useState(actions.isInCart(item.id));
	const [isInWishlist, setIsInWishlist] = useState(actions.isInWishlist(item.id));

	const handleAddToCart = () =>
	{
		actions.manageCart(item, false);
		setIsInCart(true);
	};
	const handleRemoveFromCart = () =>
	{
		actions.manageCart(item, true);
		setIsInCart(false);
	};

	const handleAddToWishlist = () =>
	{
		actions.manageWishlist(item, false);
		setIsInWishlist(true);
	};
	const handleRemoveFromWishlist = () =>
	{
		actions.manageWishlist(item, true);
		setIsInWishlist(false);
	};

	return (
		<View style={styles.shopLayout__item__container}>
			<Image source={{ uri: item.image }} style={styles.shopLayout__item__image} resizeMode="cover"/>

			<View style={styles.shopLayout__item__info}>
				<Text style={styles.shopLayout__item__info__title}>{item.name}</Text>
				<Text style={styles.shopLayout__item__info__price}>${item.price}</Text>
			</View>

			<View style={styles.shopLayout__item__actions}>
				{
					isInCart ?
					(
						<TouchableOpacity style={styles.shopLayout__item__actions__button} onPress={handleRemoveFromCart}>
							<Text style={styles.shopLayout__item__actions__button__text}>Remove from Cart</Text>
						</TouchableOpacity>
					)
					:
					(
						<TouchableOpacity style={styles.shopLayout__item__actions__button} onPress={handleAddToCart}>
							<Text style={styles.shopLayout__item__actions__button__text}>Add to Cart</Text>
						</TouchableOpacity>
					)
				}

				{
					isInWishlist ?
					(
						<TouchableOpacity style={styles.shopLayout__item__actions__button} onPress={handleRemoveFromWishlist}>
							<Text style={styles.shopLayout__item__actions__button__text}>Remove from Wishlist</Text>
						</TouchableOpacity>
					)
					:
					(
						<TouchableOpacity style={styles.shopLayout__item__actions__button} onPress={handleAddToWishlist}>
							<Text style={styles.shopLayout__item__actions__button__text}>Add to Wishlist</Text>
						</TouchableOpacity>
					)
				}
			</View>
		</View>
	);
}

export default OrderItem;