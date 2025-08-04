import { Colors } from '@/Color';
import { supabase } from '@/supabase';
import { Heart } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ReplyCommentsCards from './ReplyCommentsCards';

const { width } = Dimensions.get("screen");
const _width = width * 0.9;
const _height = _width / 10;


const CommentsCard = ({ item, inputView}: { item: any, inputView:any }) => {
  const [showRepliesFor, setShowRepliesFor] = useState<string | null>(null);
  const [commentReplies, setCommentReplies] = useState<any>(null);
  
    useEffect(() => {
      const getReply = async () => {
        const { data, error } = await supabase.from("comment_reply").select("*");
        if (error)
          console.error("impossible de recuperer les replys", error.message);
        setCommentReplies(data);
      };
  
      getReply();
    }, []);
  
  return (
    <View style={styles.reply}>
        <View
          key={item.id}
          style={{
            width: _width,
            justifyContent: "space-between",
            flexDirection: "row",
            marginBottom: 20,
          }}
        >
          {/** Image profil + username + description commentaire */}
          <View style={{ flexDirection: "row", gap: 10, width: width }}>
            <Image
              style={styles.avatar}
              source={{
                uri: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
              }}
            />
            <View style={{ justifyContent: "center", width: width * 0.77 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Text
                    style={{ color: Colors.primaryDark, paddingVertical: 5 }}
                  >
                    {item.user_info.username}
                  </Text>
                  <Text style={{ fontSize: 13, width: width * 0.65 }}>
                    {item.description}
                  </Text>
                </View>
                {/** Bouton like */}
                <Heart size={28} color={Colors.black} />
              </View>
              <View style={{ marginTop: 10, flexDirection: "row", gap: 10 }}>
                <Text style={{ fontSize: 12 }}>18h</Text>
                <TouchableOpacity
                  onPress={inputView}
                >
                  <Text style={{ fontSize: 12 }}>Répondre</Text>
                </TouchableOpacity>
              </View>
              {showRepliesFor !== item.id ? (
                <View>
                  {commentReplies?.filter((i: any) => i?.commentId === item.id)
                    ?.length === 0 ? null : (
                    <TouchableOpacity
                      style={styles.reponseReplyView}
                      onPress={() => setShowRepliesFor(item.id)}
                    >
                      <View
                        style={{
                          width: 20,
                          height: 1,
                          backgroundColor: Colors.primaryDark,
                        }}
                      />
                      <Text style={{ fontSize: 12 }}>
                        Voir{" "}
                        {
                          commentReplies?.filter(
                            (i: any) => i?.commentId === item.id
                          )?.length
                        }{" "}
                        réponses
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                <View style={{ flex: 1 }}>
                  <FlatList
                    data={commentReplies?.filter(
                      (i: any) => i?.commentId === item.id
                    )}
                    keyExtractor={(item) => item.id?.toString()}
                    renderItem={({ item }) => <ReplyCommentsCards item={item} onReply={inputView}/>}
                    showsVerticalScrollIndicator={false}
                  />
                  <TouchableOpacity
                    style={[styles.reponseReplyView]}
                    onPress={() => setShowRepliesFor(null)}
                  >
                    <View
                      style={{
                        width: 20,
                        height: 1,
                        backgroundColor: Colors.primaryDark,
                      }}
                    />
                    <Text style={{ fontSize: 12 }}>Cacher les reponses</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
  )
}

export default CommentsCard

const styles = StyleSheet.create({
  reply: {
    flexDirection: "row",
    gap: 10,
    flex: 1,
  },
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
    bottomContent: {
      position: "absolute",
      bottom: 15,
      left: 8,
      right: 35,
      marginHorizontal: 10,
    },
    description: {
      color: Colors.white,
      fontSize: 13,
      marginBottom: 4,
      textShadowColor: Colors.shadow,
      textShadowOffset: { width: 0, height: 3 },
      textShadowRadius: 2,
    },
    recipeCategorie: {
      backgroundColor: Colors.accent,
      borderRadius: 50,
      position: "absolute",
      top: 10,
      left: 10,
      paddingHorizontal: 4,
      textAlign: "center",
      marginHorizontal: 10,
    },
    recipeCategorieTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: Colors.white,
      padding: 2,
    },
    recipeInfo: {
      backgroundColor: "rgba(0,0,0,0.6)",
      borderRadius: 6,
      paddingHorizontal: 4,
      padding: 4,
    },
    recipeTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: Colors.white,
      marginBottom: 5,
    },
    recipeMetrics: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    difficultyBadge: {
      paddingHorizontal: 4,
      paddingVertical: 1,
      borderRadius: 6,
    },
    difficultyText: {
      fontSize: 12,
      fontWeight: "600",
      color: Colors.white,
    },
    durationText: {
      fontSize: 13,
      color: Colors.white,
      fontWeight: "500",
    },
    actionIconContainer: {
      padding: 4,
      alignItems: "center",
    },
      avatar: {
    width: 40,
    height: 40,
    borderRadius: 26,
  },
})