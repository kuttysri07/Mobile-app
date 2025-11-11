import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
const testImage = require("../assets/images/test.jpg");
const index = () => {
  const [isModelShow, setIsModelShow] = useState(false);

  return <SafeAreaView style={{flex:1, backgroundColor:'black'}}>
       <View style={style.container}>
      <StatusBar backgroundColor='black' barStyle='light-content' hidden={isModelShow} />
      <Text style={{ color: "white", padding: 10, fontSize: 20 }}>
        Mobile App
      </Text>
      <Pressable onLongPress={() => setIsModelShow(true)}>
        <Image source={testImage} style={style.testImage} />
      </Pressable>

      <ScrollView>
        <Text style={{ color: "white", padding: 20 }}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          nobis adipisci quis itaque vitae quod. Eos vitae alias dolorem
          molestiae, blanditiis commodi animi reprehenderit ex aliquam,
          perspiciatis magni facilis impedit. Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Temporibus iusto consectetur tempora
          illum modi explicabo accusantium repellendus sapiente quae
          necessitatibus, ducimus fugiat ipsam labore sint architecto soluta.
          Ipsa, doloremque voluptatem! Lorem ipsum dolor sit amet, consectetur
          adipisicing elit. Ad cumque accusantium dolorem, consequuntur
          laboriosam a iste illo praesentium minima omnis labore eius enim.
          Fugiat adipisci quia omnis quas aut. Eos? Lorem ipsum, dolor sit amet
          consectetur adipisicing elit. Excepturi nemo sapiente repellendus ut
          eaque, blanditiis, ea in reiciendis inventore, aperiam perspiciatis
          ad! Eum eius aliquid assumenda ducimus suscipit? Omnis dignissimos
          quasi nam, dolor iure tempore dolorem voluptas voluptatem labore modi
          at animi eaque blanditiis! Nobis explicabo nulla culpa doloribus,
          quisquam veniam nesciunt numquam quaerat. Est placeat eius alias sunt
          itaque blanditiis numquam aut tempora vero at a voluptatem, eaque odio
          magnam ipsa ratione. Dolor sint saepe laudantium nesciunt eos tempore
          quod cupiditate iste alias recusandae necessitatibus debitis qui quae,
          incidunt voluptatum? Temporibus quaerat illum dignissimos suscipit
          ullam omnis cupiditate! Mollitia quidem in, minus dicta perspiciatis
          omnis illo, facere adipisci nobis dolorem quibusdam sapiente numquam
          ipsam aspernatur deserunt sint deleniti corrupti. Esse voluptas minima
          deserunt. Assumenda illum obcaecati autem alias aperiam ipsum expedita
          quae neque, at eius quidem deserunt doloremque, repellendus veritatis
          quod laboriosam. Quo libero possimus, sint laborum quae, voluptatem
          repudiandae pariatur ratione maiores est cupiditate, amet illo vitae
          quas deserunt mollitia inventore vel reprehenderit perspiciatis autem.
          Quod at pariatur eveniet nulla. Ab deleniti vitae accusantium quia
          sint maiores velit voluptatem, quasi obcaecati vel placeat? Harum,
          repellendus repudiandae quidem impedit sint possimus facere at
          obcaecati nobis quaerat sit illum odit?
        </Text>

        <Button
          title="Accept"
          onPress={() => setIsModelShow(true)}
        ></Button>

        <Button
          title="Go to Profile"
          onPress={() => router.push('/profile')}
          color="blue"
        ></Button>

        <Modal presentationStyle="pageSheet" onRequestClose={()=> setIsModelShow(false)} animationType="slide" visible={isModelShow}>
          <View style={style.container}>
            <Text style={{color:'white' , padding:20}}>Modal Content</Text>
            <ActivityIndicator style={style.container}  size='large' color='white' />
            <Button title="Alert Button" onPress={()=> Alert.alert('Invalid Data', 'Button Is Invalid!' , [
              {
                text:'OK',
                onPress:()=> console.log('OK Pressed!')
              },
              {
                text:'Cancel',
                onPress:()=> console.log('Cancel is Pressed!')
              }
            ])}></Button>
            <Button title="Close" color='midnightblue' onPress={()=> setIsModelShow(false)}></Button>
          </View>
        </Modal>
      </ScrollView>
    </View>
  </SafeAreaView>;
};

export default index;

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    color: "white",
    alignItems: "center",
    padding: 20,
  },
  testImage: {
    height: 200,
    width: 300,
    paddingBottom: 20,
  },
});
