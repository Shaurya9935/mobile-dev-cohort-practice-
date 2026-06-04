import {
  Text,
  View,
  Image,
  TextInput,
  Pressable,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
      }}
    >
      {/* Header */}
      <View
        style={{
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <Image
          source={require("@/assets/images/icon.png")}
          style={{
            width: 100,
            height: 100,
            marginBottom: 10,
          }}
        />

        <Text
          style={{
            fontSize: 40,
            fontWeight: "bold",
          }}
        >
          Sign In
        </Text>

        <Text
          style={{
            color: "#808080",
            marginTop: 5,
          }}
        >
          Let's experience the joy of telecare AI.
        </Text>
      </View>

      {/* Form */}
      <View>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          Email Address
        </Text>

        <TextInput
          placeholder="someone123@gmail.com"
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="#808080"
          style={{
            borderWidth: 2,
            borderColor: "#7fdc51",
            borderRadius: 20,
            paddingHorizontal: 15,
            paddingVertical: 15,
            fontSize: 16,
            marginBottom: 20,
          }}
        />

        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          Password
        </Text>

        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#808080"
          style={{
            borderWidth: 2,
            borderColor: "#7fdc51",
            borderRadius: 20,
            paddingHorizontal: 15,
            paddingVertical: 15,
            fontSize: 16,
          }}
        />
      </View>

      {/* Sign In Button */}
      <Pressable
        onPress={() => console.log("Sign In")}
        style={{
          backgroundColor: "#7fdc51",
          paddingVertical: 18,
          borderRadius: 20,
          alignItems: "center",
          marginTop: 25,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Sign In →
        </Text>
      </Pressable>

      {/* Social Icons */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 30,
        }}
      >
        <Image
          source={require("@/assets/images/facebook-icon.png")}
          style={{
            width: 50,
            height: 50,
            marginHorizontal: 10,
          }}
        />

        <Image
          source={require("@/assets/images/google-icon.png")}
          style={{
            width: 50,
            height: 50,
            marginHorizontal: 10,
          }}
        />

        <Image
          source={require("@/assets/images/instagram-icon.png")}
          style={{
            width: 50,
            height: 50,
            marginHorizontal: 10,
          }}
        />
      </View>

      {/* Footer */}
      <View
        style={{
          alignItems: "center",
          marginTop: 25,
        }}
      >
        <Text>
          Don't have an account?{" "}
          <Text
            style={{
              color: "#7fdc51",
            }}
          >
            Sign Up
          </Text>
        </Text>

        <Text
          style={{
            color: "#7fdc51",
            marginTop: 8,
          }}
        >
          Forgot your password?
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;