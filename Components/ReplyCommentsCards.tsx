import { Colors } from "@/Color";
import {
    Heart
} from "lucide-react-native";
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get("screen");
const _width = width * 0.9;


const ReplyCommentsCards = ({ item, onReply }: { item: any, onReply : any }) => {
  return (
      <View style={[styles.reply]}>
        <View
          key={item.id}
          style={{
            width: _width * 0.85,
            justifyContent: "space-between",
            flexDirection: "row",
            marginTop: 20,
          }}
        >
          {/** Image profil + username + description commentaire */}
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Image
              style={styles.avatar}
              source={{
                uri: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
              }}
            />
            <View style={{ justifyContent: "center" }}>
              <Text style={{ color: Colors.primaryDark, paddingVertical: 5 }}>
                {item.user_info.username}
              </Text>
              <Text style={{ fontSize: 13, width: width * 0.5 }}>
                {item.description}
              </Text>
              <View style={{ marginTop: 10, flexDirection: "row", gap: 10 }}>
                <Text style={{ fontSize: 12 }}>18h</Text>
                <TouchableOpacity
                  onPress={onReply}
                >
                  <Text style={{ fontSize: 12 }}>Répondre</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          {/** Bouton like */}
          <Heart size={28} color={Colors.black} />
        </View>
      </View>
    );
}

export default ReplyCommentsCards

const styles = StyleSheet.create({
 reply: {
    flexDirection: "row",
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 26,
  }
})