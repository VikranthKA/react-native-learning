import { View } from "react-native";
import FlatlistComponent from "./components/Flatlist";
import "./global.css";
import ScrollViewComponent from "./components/ScrollViewComponent";
import SafeAreaViewComponent from "./components/SafeAreaViewComponent";
import ModalComponent from "./components/ModalComponent";

export default function App() {
  return ( 
    <View className="flex-1">
      <ModalComponent/>
      {/* <SafeAreaViewComponent/> */}
      {/* <FlatlistComponent /> */}
      {/* <ScrollViewComponent/> */}
    </View>
  );
}

