import { nowPlayingAction } from '@/actions/movies/now-playing.actions';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import "./global.css";

const queryClient = new QueryClient;

const RootLayaout = () => {
  nowPlayingAction();
  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{
        headerShown: false
      }} />

    </QueryClientProvider>
  )
}

export default RootLayaout