export interface ICategories{
    id: string;
    category: string;
    type: string;
}
export interface FormMutation {
    category: string;
    type: string;
}
export interface CategoryApi{
    [key: string]: FormMutation;
}