import { Redirect } from 'expo-router';

/**
 * Home Screen - Redirects to Chat
 * 
 * The Chat screen is the main interface for Bharat AI.
 * This screen automatically redirects users to the chat tab.
 */
export default function HomeScreen() {
  return <Redirect href="/(tabs)/chat" />;
}
