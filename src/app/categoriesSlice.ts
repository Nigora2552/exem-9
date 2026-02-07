import type {CategoryApi, FormMutation, ICategories} from "../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axiosApi from "../axiosApi.ts";
import type {AppDispatch, RootState} from "./store/store.ts";

interface CategoriesState {
    categories: ICategories[];
    oneCategory: FormMutation | null;
    loading: boolean;
}

const initialState: CategoriesState = {
    categories: [],
    oneCategory: null,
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
            state.categories = action.payload
        });
        builder.addCase(fetchCategory.rejected, (state) => {
            state.loading = false;
        });
        builder.addCase(removeCategoryById.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(removeCategoryById.fulfilled, (state) => {
            state.loading = false;
        });
        builder.addCase(removeCategoryById.rejected, (state) => {
            state.loading = false;
        });
        builder.addCase(editCategoryById.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(editCategoryById.fulfilled, (state) => {
            state.loading = false;
        });
        builder.addCase(editCategoryById.rejected, (state) => {
            state.loading = false;
        });
        builder.addCase(getOneCategory.pending, (state) => {
            state.loading = true;
            state.oneCategory = null
        });
        builder.addCase(getOneCategory.fulfilled, (state, action) => {
            state.loading = false;
            state.oneCategory = action.payload
        });
        builder.addCase(getOneCategory.rejected, (state) => {
            state.loading = false;
        });
    }
});


export const selectCategories = (state: RootState) => state.category.categories
export const selectOneCategory = (state: RootState) => state.category.oneCategory
export const selectLoading = (state: RootState) => state.category.loading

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
    });


export const removeCategoryById = createAsyncThunk<void, string, {
    dispatch: AppDispatch
}>('category/removeCategoryById',
    async (id, thunkAPI) => {
        await axiosApi.delete(`category/${id}.json`)
        await thunkAPI.dispatch(fetchCategory())
    });

export const editCategoryById = createAsyncThunk<void, { id: string, category: FormMutation }>('category/editCategoryById',
    async ({id, category}) => {
        await axiosApi.put(`category/${id}.json`, category)
    });

export const getOneCategory = createAsyncThunk <FormMutation | null, string>('category/getOneCategory',
    async (id) => {
    const response = await axiosApi.get(`category/${id}.json`);
    return response.data
    })

export const categoryReducer = categorySlice.reducer;