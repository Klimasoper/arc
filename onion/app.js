/*
 * COMPOSITION ROOT — сборка зависимостей.
 * Зависимости направлены ВНУТРЬ:
 *   Infrastructure → Application → Domain
 */

var repository = new InMemoryMovieRepository();  
var service = new MovieService(repository);       
var ui = new MovieUI(service);                    