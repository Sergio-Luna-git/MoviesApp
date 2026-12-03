import { movieAPI } from "@/api/movie-api";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const nowPlayingAction = async () => {
    try {
        //llama a la api
        const { data } = await movieAPI.get<MovieDBMoviesResponse>('/now_playing');
        console.log(data);


        //const movies = data.results.map((movie) => MovieMapper.fromTheMovieDBToMovie(movie));
        //recoge los resultados
        const movies = data.results.map(MovieMapper.fromTheMovieDBToMovie);

        //json.stringify coge la lista de objetos y la transforma en un json, null -> nula el formato de objeto y 2 de tabulación
        console.log(JSON.stringify(movies, null, 2));
        return movies;
    } catch (error) {
        console.log(error)
        throw 'Cannot load now playing movies'
    }
} 