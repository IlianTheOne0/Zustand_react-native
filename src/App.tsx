import { View } from "react-native";

import { ShopLayout } from "./features/shop/index";

import "./utils/TriggerStyles";

import { styles } from "./utils/Css";

function App()
{
  return (
    <View style={styles.container}>
      <ShopLayout/>
    </View>
  );
}

export default App;