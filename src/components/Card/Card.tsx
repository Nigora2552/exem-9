import type {ICategories} from "../../types";
import {removeCategoryById} from "../../app/categoriesSlice.ts";
import {useAppDispatch} from "../../app/hooks.ts";

interface Props {
    item: ICategories;
    showModalInCart: ()=> void;
}

const Card: React.FC<Props> = ({item,showModalInCart}) => {
    const dispatch = useAppDispatch();


    const deleteByID = (id: string) => {
        dispatch(removeCategoryById(id))
    }
    return (
        <div className="card mb-3">
            <div className="card-body d-flex">
                <p className="card-text">{item.category}</p>
                <div className='ms-auto'>
                    <span className='me-3'>{item.type}</span>
                    <button type='button' className='btn btn-secondary btn me-3' onClick={showModalInCart}>Edit</button>
                    <button type='button' className='btn btn-danger' onClick={() => deleteByID(item.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default Card;