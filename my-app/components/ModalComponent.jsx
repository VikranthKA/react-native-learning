
import { Modal, View, Text } from "react-native";

function ModalComponent() {
  return (
    <Modal
      visible={true}
      animationType="slide"
      transparent={true}
      onRequestClose={() => alert("Modal has been closed")}
    >
      <View className="flex-1 m-10 justify-center items-center bg-black/50">
        <View className="bg-white p-10 rounded-xl">
          <Text className="text-black text-xl">
            This is modal
          </Text>
        </View>
      </View>
    </Modal>
  );
}

export default ModalComponent;
