import { db } from "../config/db.js";

export const getMovies = async (req, res) => {
  try {
    const movies = await db.movie.findMany(); // Fetch movies from the database
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: "Error fetching movies", error });
  }
};

export const getMovieById = async (req, res) => {
  const { id } = req.params;
  const movie = await db.movie.findUnique({ where: { id } }); // Fetch movie by ID from the database
  if (movie) {
    res.status(200).json(movie);
  } else {
    res.status(404).json({ message: "Movie not found" });
  }
};

export const createMovie = async (req, res) => {
  const { title, director, year } = req.body;
  const newMovie = await db.movie.create({
    data: {
      title,
      director,
      year,
    },
  });
  res.status(201).json(newMovie);
};

export const updateMovie = async (req, res) => {
  const { id } = req.params;
  const { title, director, year } = req.body;

  const updatedMovie = await db.movie.update({
    where: { id },
    data: {
      title,
      director,
      year,
    },
  });

  res.status(200).json(updatedMovie);
};

export const deleteMovie = async (req, res) => {
  const { id } = req.params;
  await db.movie.deleteMany({ where: { id } });
  res.status(204).send();
};
