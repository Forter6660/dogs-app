import './Dogs.css';
import { useState } from 'react';
import dogsData from '../data/dog.json';
import type { Dog } from '../Dog';
import { DogCard } from '../components/DogCard/DogCard';

const dogs: Dog[] = dogsData.dog_breeds;

export const Dogs = () => {
    const [searchT, setSearchT] = useState('');

    const filteredDogs = dogs.filter((dog) =>
        dog.breed_name
            .toLowerCase()
            .includes(searchT.trim().toLowerCase())
    );

    return (
        <main className="dogs-page">
            <h1>Dog Breeds</h1>

            <input
                className="dogs-search"
                type="text"
                placeholder="Search dog breed..."
                value={searchT}
                onChange={(event) => setSearchT(event.target.value)}
            />

            {filteredDogs.length > 0 ? (
                <section className="dogs-list">
                    {filteredDogs.map((dog) => (
                        <DogCard key={dog.id} dog={dog} />
                    ))}
                </section>
            ) : (
                <p className="no-results">
                    No dog breeds found.
                </p>
            )}
        </main>
    );
};
