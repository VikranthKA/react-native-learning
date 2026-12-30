import { FlatList, Text, View } from "react-native"

const FlatlistComponent = () => {
    const DATA = [
        {id:'1', title:'First Item'},
        {id:'2', title:'Second Item'},
        {id:'3', title:'Third Item'},
        {id:'4', title:'Fourth Item'},
        {id:'5', title:'Fifth Item'}
    ]
  return (

        <View className="flex-1 items-center justify-center m-4 bg-red-600">
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="p-4">
            <Text className="text-lg">{item.title}</Text>
          </View>
        )}
      />
      //flatist for rendering larger lists
      //map function for smaller lists
    </View>
  )
}

export default FlatlistComponent