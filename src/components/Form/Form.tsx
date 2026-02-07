import {type ChangeEvent, useState} from "react";
import type {FormMutation} from "../../types";

interface Props {
    initialValues?: FormMutation | null;
    isEdit?: boolean;
    addCategory: (category: FormMutation) => void
}

const Form: React.FC<Props> = ({initialValues, isEdit = false,addCategory}) => {
    const [form, setForm] = useState<FormMutation>(initialValues || {category: '', type: ''});

    const onInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;

        setForm({...form, [name]: value})
    }

    const onSubmitForm = (e: React.FormEvent) => {
        e.preventDefault();

        if(form.category.trim().length > 0 && form.type.trim().length > 0){
            addCategory({...form})
        }

        setForm({category: '', type: ''})
    }
    return (
        <form onSubmit={onSubmitForm} className='container-md mt-3 p-2'>
            <input
                className="form-control form-control mb-3"
                type="text"
                placeholder="Enter catygories"
                name='category'
                value={form.category}
                onChange={onInputChange}
            />
            <select
                className="form-select mb-3"
                id='type'
                value={form.type}
                name='type'
                onChange={onInputChange}
            >
                <option value='' disabled>Type: </option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>
            <button type="submit" className="btn btn-secondary">{isEdit ? 'Edit' : 'Save'}</button>
        </form>
    );
};

export default Form;