
import type {FormMutation} from "../../types";
import Form from "../../components/Form/Form.tsx";

import {addCategory, selectLoading} from "../../app/categoriesSlice.ts";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";

const AddForm = () => {
    const dispatch = useAppDispatch();
    const isLoading = useAppSelector(selectLoading);



    const addCategories = async (category: FormMutation) => {
        await dispatch(addCategory(category));
        alert('Category added successfully!');
    }

    return (
        <Form submitForm={addCategories} loading={isLoading}/>
    );
};

export default AddForm;