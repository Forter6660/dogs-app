import type { Dog } from '../../Dog';
import './DogCard.css';

type DogCardProps = {
  dog: Dog;
}

export const DogCard = ({
    dog
  }: DogCardProps) => {
    const { breed_name, adult_weight_kg, estimated_purchase_price_pln, description} = dog;

  return (
        <article className="dog-card">
            <h2>{breed_name}</h2>

            <dl>
              <div>
                <dt>Adult Weight</dt>
                <dd>{adult_weight_kg}</dd>
              </div>
              <div>
                <dt>Estimated Price</dt>
                <dd>{estimated_purchase_price_pln}</dd>
              </div>
            </dl>
        </article>
  )
}
