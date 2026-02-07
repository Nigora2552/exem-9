import type {ICategories} from "../../types";

interface Props {
    item: ICategories;
}

const Card:React.FC<Props> = ({item}) => {
    return (
        <div className="card mb-3" >
            <div className="card-body d-flex">
                <p className="card-text">{item.category}</p>
                <div className='ms-auto'>
                    <span className='me-3'>{item.type}</span>
                    <button type='button' className='btn btn-secondary btn me-3'>Edit</button>
                    <button type='button' className='btn btn-danger '>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default Card;