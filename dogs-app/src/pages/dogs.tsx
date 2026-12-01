
import './Dogs.css';
import { useState } from 'react';
import dogsData from '../data/dog.json';
import type { Dog } from '../Dog';
import { DogCard } from '../components/DogCard/DogCard';
import { SortOrderType } from '../types/SortOrder';
import { DogSizeType } from '../types/DogSize';

const dogs: Dog[] = dogsData.dog_breeds;

export const Dogs = () => {
    const [searchT, setSearchT] = useState('');
    const [sortOrder, setSortOrder] = useState<SortOrderType>(
        SortOrderType.ASC
    );
    const [dogSize, setDogSize] = useState<DogSizeType>(
        DogSizeType.ALL
    );

    const filteredDogs = dogs.filter((dog) => {
        const matchesSearch = dog.breed_name
            .toLowerCase()
            .includes(searchT.trim().toLowerCase());

        const matchesSize =
            dogSize === DogSizeType.ALL ||
            (dogSize === DogSizeType.SMALL &&
                dog.adult_weight_kg <= 5) ||
            (dogSize === DogSizeType.MEDIUM &&
                dog.adult_weight_kg > 5 &&
                dog.adult_weight_kg <= 10) ||
            (dogSize === DogSizeType.LARGE &&
                dog.adult_weight_kg > 10);

        return matchesSearch && matchesSize;
    });

    // Sortowanie
    const getSortedDogs = (list: Dog[]) => {
        const sortedList = [...list];

        switch (sortOrder) {
            case SortOrderType.ASC:
                return sortedList.sort((a, b) =>
                    a.breed_name.localeCompare(b.breed_name, 'pl')
                );

            case SortOrderType.PRICE_ASC:
                return sortedList.sort(
                    (a, b) =>
                        a.estimated_purchase_price_pln -
                        b.estimated_purchase_price_pln
                );

            case SortOrderType.PRICE_DESC:
                return sortedList.sort(
                    (a, b) =>
                        b.estimated_purchase_price_pln -
                        a.estimated_purchase_price_pln
                );

            case SortOrderType.ASC:
            default:
                return sortedList;
        }
    };

    const sortedDogs = getSortedDogs(filteredDogs);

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

            <select
                value={sortOrder}
                onChange={(event) =>
                    setSortOrder(event.target.value as SortOrderType)
                }
            >
                {Object.values(SortOrderType).map((order) => (
                    <option key={order} value={order}>
                        {order}
                    </option>
                ))}
            </select>

            <select
                value={dogSize}
                onChange={(event) =>
                    setDogSize(event.target.value as DogSizeType)
                }
            >
                {Object.values(DogSizeType).map((size) => (
                    <option key={size} value={size}>
                        {size}
                    </option>
                ))}
            </select>

            {sortedDogs.length > 0 ? (
                <section className="dogs-list">
                    {sortedDogs.map((dog) => (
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
