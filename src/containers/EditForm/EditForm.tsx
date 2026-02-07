import Form from "../../components/Form/Form.tsx";
import {useParams} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {editCategoryById, getOneCategory, selectLoading, selectOneCategory} from "../../app/categoriesSlice.ts";
import {useEffect} from "react";
import type {FormMutation} from "../../types";

const EditForm = () => {
    const dispatch = useAppDispatch();
    const oneCategory = useAppSelector(selectOneCategory);
    const isLoading = useAppSelector(selectLoading);
    const {id} = useParams<{ id: string }>();
    console.log(id)

    useEffect(() => {
        if (id) {
            dispatch(getOneCategory(id))
        }
    }, [dispatch, id]);


    const editOneCategoryById = async (category: FormMutation) => {
        if (id) {
            await dispatch(editCategoryById({id, category}));
            alert('Category edited successfully!')
        }
    }

    return (

        <Form loading={isLoading} initialValues={oneCategory} isEdit={true} submitForm={editOneCategoryById}/>

    );
};

export default EditForm;