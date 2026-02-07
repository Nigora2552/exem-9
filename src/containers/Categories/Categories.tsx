
import Modal from "../../components/Modal/Modal.tsx";
import { useState} from "react";
import Form from "../../components/Form/Form.tsx";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import type {FormMutation} from "../../types";
import {addCategory, fetchCategory, selectCategories} from "../../app/categoriesSlice.ts";
import Card from "../../components/Card/Card.tsx";

const Categories = () => {
    const dispatch = useAppDispatch();
    const category = useAppSelector(selectCategories)
    const [showModal, setShowModal] = useState<boolean>(false)

    const addCategories = async (category: FormMutation) => {
        await dispatch(addCategory(category));
        alert('Category added successfully!');
        dispatch(fetchCategory())
        setShowModal(false)
    }



    return (
        <div className='container'>
         <div className='d-flex justify-content-between mb-4'>
             <h1 className='mb-3'> Categories</h1>
             <button type='button' className='btn btn-secondary align-self-center' onClick={() => setShowModal(true)}>Add</button>
         </div>
            {category && category.length > 0 &&
            category.map(item =>(
                <Card key={item.id} item={item}/>
            ))}

            <Modal title='Add category' show={showModal}>
                <Form addCategory={addCategories}/>
            </Modal>
        </div>
    );
};

export default Categories;