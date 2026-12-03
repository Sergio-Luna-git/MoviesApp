import useMovies from '@/presentation/hooks/useMovies';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeSCreen = () => {
    const safeArea = useSafeAreaInsets();

    const { nowPlaying } = useMovies();

    if (nowPlaying.isLoading) {
        return (
            <SafeAreaView className='justify-center items-centerflex'>
                <ActivityIndicator color="purple" size={40} />
            </SafeAreaView>
        )
    }

    return (
        <View className='' style={{ paddingTop: SafeArea.Top }}>

        </View>
    )
}

export default HomeSCreen