import { Text, View, Image, Pressable } from "react-native"
import { TextInput } from "react-native";
import React, {useState} from "react"

export default function Homescreen() {

  const [ name, setName] = useState("")
  return (
    <View>
      <Text numberOfLines={3}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ullam eius facere voluptas, quas harum recusandae repudiandae corporis sequi, deleniti ad ipsa consectetur optio minima? Ullam ratione cumque nam quibusdam corporis laborum nesciunt quasi, alias exercitationem! Aliquid reiciendis, necessitatibus et itaque ipsum aut soluta, ullam obcaecati eligendi unde illo, veritatis cum.</Text>

      <Image 
        source={require("@/assets/images/icon.png")}
        style= {{
          height: 100,
          width: 100
        }}
        blurRadius = {30}
      />

      <TextInput
      placeholder="Enter Your name"
      value = {name}
      onChangeText={setName}
      placeholderTextColor={"blue"}
      style = {{
        borderWidth: 1,
        borderColor: "#ddd",
        marginTop: 10,
        fontSize: 24,
      }}
      />

      <Pressable 
      onPress={() => alert("Button pressed")}
      style= {({pressed}) => ({
        backgroundColor: pressed ? "#4a42d4" : "#6c63ff"
      })}
      >
        {({pressed}) =>
          pressed ? <Text>Pressing...</Text> : <Text>Press Me</Text>
        }
      </Pressable>
    </View>
  )
}