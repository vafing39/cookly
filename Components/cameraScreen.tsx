import { Colors } from '@/Color';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Aperture, Camera } from "lucide-react-native";
import { useRef, useState } from 'react';
import { Button, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function CameraScreen({onClose, onPhotoTaken} : any) {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [uri, setUri] = useState<any>(null);
  const ref = useRef<CameraView>(null);

    
  

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  const takePicture = async () => {
    const photo = await ref.current?.takePictureAsync()
    setUri(photo?.uri)
    onPhotoTaken(photo?.uri)
  }

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    setUri(result?.assets[0]?.uri)
    onPhotoTaken(result?.assets[0]?.uri)
  };

  const renderPicture = () => {
    return (
      <View>
        <Image
          source={{ uri }}
          contentFit="contain"
          style={{ width: Dimensions.get('window').width, aspectRatio: 1}}
        />
        <Button onPress={() => setUri(null)} title="Take another picture" />
        <Button onPress={onClose} title="choisir cette photo" />
      </View>
    );
  };


  return (
    <View style={styles.container}>
        {
        uri ? renderPicture() : 
      <CameraView style={styles.camera} facing={facing} ref={ref}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose}>
            <Text>Fermer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={()=>takePicture()}>
                <Camera size={50} color={Colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={()=>pickImage()}>
                <Aperture size={50} color={Colors.white} />
            </TouchableOpacity>
        </View>
      </CameraView>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});