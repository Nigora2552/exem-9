import type {CategoryApi, FormMutation, ICategories} from "../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axiosApi from "../axiosApi.ts";
import type {RootState} from "./store/store.ts";

interface CategoriesState {
    category: ICategories[];
    loading: boolean;
}

const initialState: CategoriesState = {
    category: [],
    loading: false,
}

export const categorySlice = createSlice({
    name: 'category',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(addCategory.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(addCategory.fulfilled, (state) => {
            state.loading = false;
        });
        builder.addCase(addCategory.rejected, (state) => {
            state.loading = false;
        });
        builder.addCase(fetchCategory.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchCategory.fulfilled, (state, action) => {
            state.loading = false;
            state.category = action.payload
        });
        builder.addCase(fetchCategory.rejected, (state) => {
            state.loading = false;
        });
    }
});



export const selectCategories = (state: RootState)=> state.category.category

export const addCategory = createAsyncThunk<void, FormMutation | null>('category/addCategory',
    async (category) => {
        await axiosApi.post<FormMutation | null>('category.json', category);
    });

export const fetchCategory = createAsyncThunk<ICategories[], void>('category/fetchCategory',
    async () => {
        const response = await axiosApi.get<CategoryApi | null>('category.json');
        const dataObject = response.data;

        if (dataObject) {
            return Object.keys(dataObject).map(key => {
                return {
                    ...dataObject[key],
                    id: key,
                }
            })
        }
        return []
    })

export const categoryReducer = categorySlice.reducer;