import { Colors } from '@/Color';
import { LucideX, Send } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TextInput, View } from 'react-native';

const { width } = Dimensions.get("screen");
const _width = width * 0.9;
const _height = _width / 10;

const InputReplyCard = ({id, onSend, onSendReply, viewChanger}:{id:any, onSend:any, onSendReply:any, viewChanger:any}) => {

      const [desc, setDesc] = useState(""); // champ texte
    
  switch (id) {
      case 1:
        return (
          <View style={[styles.replyContainer, { flexDirection: "row" }]}>
            <View
              style={[
                styles.replyBox,
                styles.replyBoxTop,
                {
                  borderTopLeftRadius: 30,
                  borderTopRightRadius: 30,
                  borderBottomLeftRadius: 30,
                  borderBottomRightRadius: 30,
                },
              ]}
            >
              <TextInput
                placeholder="Votre commentaire ici..."
                value={desc}
                style={[styles.replyTextInput]}
                onChangeText={(texte) => setDesc(texte)}
              />
              <Send
                size={23}
                color={Colors.primaryDark}
                style={styles.searchButton}
                onPress={onSend}
              />
            </View>
          </View>
        );
      case 2:
        return (
          <View style={styles.replyContainer}>
            <View style={[styles.replyBox, styles.replyBoxTop]}>
              <TextInput
                placeholder="Votre réponse..."
                style={styles.replyTextInput}
                onChangeText={(texte) => setDesc(texte)}
                value={desc}
              />
              <Send
                size={23}
                color={Colors.primaryDark}
                style={styles.searchButton}
                onPress={onSendReply}
              />
            </View>
            <View
              style={[
                styles.replyBox,
                styles.replyBoxBottom,
                { flexDirection: "row", justifyContent: "space-between" },
              ]}
            >
              <Text style={styles.replyFooterText}>Répondre à ImaJulian</Text>
              <LucideX
                size={20}
                color={Colors.white}
                onPress={viewChanger}
              />
            </View>
          </View>
        );
    }
}

export default InputReplyCard

const styles = StyleSheet.create({
    replyContainer: {
        paddingVertical: 20,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
      },
      replyBox: {
        width: _width,
        paddingHorizontal: 10,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
      },
      replyBoxTop: {
        backgroundColor: Colors.white,
        height: _height,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
      },
      replyBoxBottom: {
        backgroundColor: Colors.black,
        height: _width / 16,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        opacity: 0.6,
      },
      replyTextInput: {
        width: _width,
        paddingHorizontal: 10,
      },
      replyFooterText: {
        color: Colors.white,
        fontSize: 12,
      },
      reponseReplyView: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginTop: 10,
      },
      reply: {
        flexDirection: "row",
        gap: 10,
        flex: 1,
      },
        searchButton: {
    marginLeft: -50,
  }
})