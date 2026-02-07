import Modal from "../../components/Modal/Modal.tsx";
import {useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {fetchCategory, selectCategories} from "../../app/categoriesSlice.ts";
import Card from "../../components/Card/Card.tsx";
import AddForm from "../AddForm/AddForm.tsx";
import EditForm from "../EditForm/EditForm.tsx";

const Categories = () => {
    const dispatch = useAppDispatch();
    const category = useAppSelector(selectCategories)
    const [showModal, setShowModal] = useState<boolean>(false)


    useEffect(() => {
        dispatch(fetchCategory())
    }, [dispatch]);

    const handleOpenModal = () => {
        setShowModal(true)
    }

    return (
        <div className='container'>
            <div className='d-flex justify-content-between mb-4'>
                <h1 className='mb-3'> Categories</h1>
                <button type='button' className='btn btn-secondary align-self-center'
                        onClick={() => setShowModal(true)}>Add
                </button>
            </div>
            {category && category.length > 0 &&
                category.map(item => (
                    <Card key={item.id} item={item} showModalInCart={() => handleOpenModal}/>
                ))}

            <Modal title='Add category' show={showModal} onClose={() => setShowModal(false)}>
                <AddForm/>
            </Modal>
            <Modal title='Add category' show={showModal} onClose={() => setShowModal(false)}>
                <EditForm/>
            </Modal>
        </div>
    );
};

export default Categories;