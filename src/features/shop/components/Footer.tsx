import { TouchableOpacity, View, Text } from "react-native";

import { styles } from "../../../utils/Css";

type FooterProps =
{
	activeTab: string;
	setActiveTab: (tabId: string) => void;
}

function Footer({activeTab, setActiveTab}: FooterProps)
{
	const tabs = require("../assets/data/tabs.json").tabs;

	return (
		<View style={styles.shopLayout__footer}>
			{
				tabs.map
				(
					(tab) =>
					(
						<TouchableOpacity key={tab.id} style={styles.shopLayout__footer__button} onPress={() => setActiveTab(tab.id)}>
							<Text style={activeTab === tab.id ? styles.shopLayout__footer__activeTab : styles.shopLayout__footer__inactiveTab}>{tab.title}</Text>
						</TouchableOpacity>
					)
				)
			}
		</View>
	);
}

export default Footer;