import { ScrollView, Text, View } from "react-native"

const ScrollViewComponent = () => {
  return (
    <View>
        <ScrollView className="mt-10">
            <Text>First Item</Text>
            <Text>Second Item</Text>
            <Text>Third Item</Text>
        </ScrollView>
    </View>
  )
}

export default ScrollViewComponent