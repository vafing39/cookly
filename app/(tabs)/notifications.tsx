import { Colors } from "@/Color";
import {
  Bell,
  Filter,
  Heart,
  MessageCircle,
  UserPlus,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ActivityItem {
  id: string;
  type: "like" | "comment" | "follow" | "mention";
  username: string;
  avatar: string;
  content?: string;
  timestamp: string;
  isRead: boolean;
}

const MOCK_ACTIVITIES: ActivityItem[] = [
  {
    id: "1",
    type: "like",
    username: "sophie_martin",
    avatar:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
    content: "a aimé votre vidéo",
    timestamp: "2 min",
    isRead: false,
  },
  {
    id: "2",
    type: "comment",
    username: "julien_photo",
    avatar:
      "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    content: "Super vidéo ! Comment tu fais ça ?",
    timestamp: "15 min",
    isRead: false,
  },
  {
    id: "3",
    type: "follow",
    username: "emma_lifestyle",
    avatar:
      "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400",
    content: "a commencé à vous suivre",
    timestamp: "1 h",
    isRead: false,
  },
  {
    id: "4",
    type: "like",
    username: "alex_cook",
    avatar:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
    content: "a aimé votre vidéo de cuisine",
    timestamp: "3 h",
    isRead: true,
  },
  {
    id: "5",
    type: "mention",
    username: "lisa_travel",
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
    content: "vous a mentionné dans un commentaire",
    timestamp: "1 jour",
    isRead: true,
  },
];

const getActivityIcon = (type: string, color: string) => {
  switch (type) {
    case "like":
      return <Heart size={22} color={color} fill={color} strokeWidth={2.5} />;
    case "comment":
      return <MessageCircle size={22} color={color} strokeWidth={2.5} />;
    case "follow":
      return <UserPlus size={22} color={color} strokeWidth={2.5} />;
    case "mention":
      return <Bell size={22} color={color} strokeWidth={2.5} />;
    default:
      return <Bell size={22} color={color} strokeWidth={2.5} />;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case "like":
      return Colors.accent;
    case "comment":
      return Colors.secondary;
    case "follow":
      return Colors.success;
    case "mention":
      return Colors.warning;
    default:
      return Colors.gray[500];
  }
};

export default function ActivityScreen() {
  const [selectedTab, setSelectedTab] = useState<
    "all" | "likes" | "comments" | "follows"
  >("all");
  const [activities, setActivities] = useState(MOCK_ACTIVITIES);

  const filteredActivities = activities.filter((activity) => {
    if (selectedTab === "all") return true;
    if (selectedTab === "likes") return activity.type === "like";
    if (selectedTab === "comments")
      return activity.type === "comment" || activity.type === "mention";
    if (selectedTab === "follows") return activity.type === "follow";
    return true;
  });

  const unreadCount = activities.filter((activity) => !activity.isRead).length;

  const markAsRead = (id: string) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, isRead: true } : activity
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Activité</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={24} color={Colors.accent} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabs}
        >
          {[
            { key: "all", label: "Tout" },
            { key: "likes", label: "J'aime" },
            { key: "comments", label: "Commentaires" },
            { key: "follows", label: "Abonnés" },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, selectedTab === tab.key && styles.activeTab]}
              onPress={() => setSelectedTab(tab.key as any)}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab.key && styles.activeTabText,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Activity List */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {filteredActivities.length > 0 ? (
          <View style={styles.activitiesList}>
            {filteredActivities.map((activity) => (
              <TouchableOpacity
                key={activity.id}
                style={[
                  styles.activityItem,
                  !activity.isRead && styles.unreadActivity,
                ]}
                onPress={() => markAsRead(activity.id)}
              >
                <Image
                  source={{ uri: activity.avatar }}
                  style={styles.avatar}
                />

                <View style={styles.activityContent}>
                  <View style={styles.activityHeader}>
                    <Text style={styles.username}>@{activity.username}</Text>
                    <Text style={styles.timestamp}>{activity.timestamp}</Text>
                  </View>
                  <Text style={styles.activityText}>{activity.content}</Text>
                </View>

                <View
                  style={[
                    styles.activityIcon,
                    { backgroundColor: getActivityColor(activity.type) + "20" },
                  ]}
                >
                  {getActivityIcon(
                    activity.type,
                    getActivityColor(activity.type)
                  )}
                </View>

                {!activity.isRead && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyStateIcon}>
              <Bell size={44} color={Colors.gray[500]} strokeWidth={2} />
            </View>
            <Text style={styles.emptyStateTitle}>Aucune activité</Text>
            <Text style={styles.emptyStateSubtitle}>
              Vos notifications apparaîtront ici
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.primary,
  },
  unreadBadge: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 32,
    alignItems: "center",
  },
  unreadText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: "bold",
  },
  filterButton: {
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tabsContainer: {
    marginBottom: 20,
  },
  tabs: {
    paddingLeft: 20,
  },
  tab: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginRight: 16,
    borderRadius: 24,
    backgroundColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activeTab: {
    backgroundColor: Colors.accent,
  },
  tabText: {
    color: Colors.gray[600],
    fontSize: 15,
    fontWeight: "600",
  },
  activeTabText: {
    color: Colors.white,
  },
  scrollView: {
    flex: 1,
  },
  activitiesList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 16,
    position: "relative",
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  unreadActivity: {
    backgroundColor: Colors.accentLight + "10",
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  activityContent: {
    flex: 1,
    marginLeft: 16,
  },
  activityHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  username: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  timestamp: {
    color: Colors.gray[500],
    fontSize: 13,
    fontWeight: "500",
  },
  activityText: {
    color: Colors.gray[700],
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "500",
  },
  activityIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 16,
  },
  unreadDot: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accent,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
    paddingHorizontal: 40,
  },
  emptyStateIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  emptyStateTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 12,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: Colors.gray[600],
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "500",
  },
});
