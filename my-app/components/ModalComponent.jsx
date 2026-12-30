import { Modal ,View} from 'react-native';
function ModalComponent() {
  return 
   <Modal
   
        visible={true}>
        animationType='slide'
        transparent={true}
        onRequestClose={()=>alert('Modal has been closed')}
    >
    <View>
<Text>This is modal</Text>
    </View>
   </Modal>>
}

export default ModalComponent