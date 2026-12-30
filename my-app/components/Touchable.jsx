import { Text, TouchableHighlight, TouchableOpacity,Button, TouchableWithoutFeedback, View } from "react-native";

function Touchable() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <TouchableOpacity onPress={()=>alert('Password')} className="bg-red-200 px-4 py-2 rounded ">
        <Text>Press Me</Text>
      </TouchableOpacity>
      <TouchableHighlight onPress={()=>alert('Password')} className="bg-green-200 px-4 py-2 rounded mt-4">

        <Text>TouchableHighlight</Text>
      </TouchableHighlight>

      //Good for Links and Images without additional effects.
      <TouchableWithoutFeedback onPress={()=>alert('Password')}>
        <View className="bg-yellow-200 px-4 py-2 rounded mt-4">
          <Text>TouchableWithoutFeedback</Text>
          
        </View>
      </TouchableWithoutFeedback>

      <Button title="Press Me" onPress={()=>console.log('Password')} />
    </View>  )
}

export default Touchable