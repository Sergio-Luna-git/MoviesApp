import { nowPlayingAction } from "@/actions/movies/now-playing.actions"
import { useQuery } from "@tanstack/react-query"


export const useMovies = () => {

    const nowPlaying = useQuery({
        queryKey: ['movies', 'nowPlaying'],
        queryFn: nowPlayingAction,
        staleTime: 1000 * 60 * 60 * 24
    })

    return {
        nowPlaying
    }


}
export default useMovies
